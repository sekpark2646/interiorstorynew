'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function WritePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'showcase',
    tags: '',
    isSecret: false,
    allowComments: true
  })
  const [images, setImages] = useState<File[]>([])
  const [imageUrls, setImageUrls] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({})
  const [thumbnailIndex, setThumbnailIndex] = useState<number>(0)
  
  // 이미지가 추가되면 자동으로 첫 번째 이미지를 썸네일로 설정
  useEffect(() => {
    if (images.length > 0 && thumbnailIndex >= images.length) {
      setThumbnailIndex(0)
    }
  }, [images.length, thumbnailIndex])
  
  // 에디터 상태 관리
  const [editorContent, setEditorContent] = useState<Array<{ type: 'text' | 'image', content: string, id: string }>>([
    { type: 'text', content: '', id: '1' }
  ])
  const [currentTextBlock, setCurrentTextBlock] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData(prev => ({ ...prev, [name]: checked }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    
    if (images.length + files.length > 10) {
      alert('최대 10장까지 업로드할 수 있습니다')
      return
    }

    // 파일 크기 및 타입 검증
    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        alert(`${file.name}은(는) 이미지 파일이 아닙니다`)
        return false
      }
      if (file.size > 10 * 1024 * 1024) {
        alert(`${file.name}이(가) 너무 큽니다. 최대 크기는 10MB입니다`)
        return false
      }
      return true
    })

    setImages(prev => {
      const newImages = [...prev, ...validFiles]
      // 첫 번째 이미지가 추가되면 자동으로 썸네일로 설정
      if (prev.length === 0 && validFiles.length > 0) {
        setThumbnailIndex(0)
      }
      return newImages
    })
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
    setImageUrls(prev => prev.filter((_, i) => i !== index))
    
    // 썸네일 이미지가 제거된 경우 썸네일 인덱스 조정
    if (index === thumbnailIndex) {
      setThumbnailIndex(0)
    } else if (index < thumbnailIndex) {
      setThumbnailIndex(prev => prev - 1)
    }
  }

  // 에디터 관련 함수들
  const addTextBlock = () => {
    if (currentTextBlock.trim()) {
      const newBlock = { type: 'text' as const, content: currentTextBlock, id: Date.now().toString() }
      setEditorContent(prev => [...prev, newBlock])
      setCurrentTextBlock('')
    }
  }

  const addImageBlock = (imageUrl: string) => {
    const newBlock = { type: 'image' as const, content: imageUrl, id: Date.now().toString() }
    setEditorContent(prev => [...prev, newBlock])
  }

  const removeBlock = (id: string) => {
    setEditorContent(prev => prev.filter(block => block.id !== id))
  }

  const updateTextBlock = (id: string, content: string) => {
    setEditorContent(prev => prev.map(block => 
      block.id === id ? { ...block, content } : block
    ))
  }

  const moveBlock = (id: string, direction: 'up' | 'down') => {
    setEditorContent(prev => {
      const index = prev.findIndex(block => block.id === id)
      if (index === -1) return prev
      
      const newContent = [...prev]
      if (direction === 'up' && index > 0) {
        [newContent[index], newContent[index - 1]] = [newContent[index - 1], newContent[index]]
      } else if (direction === 'down' && index < newContent.length - 1) {
        [newContent[index], newContent[index + 1]] = [newContent[index + 1], newContent[index]]
      }
      
      return newContent
    })
  }

  // 드래그 앤 드롭 관련 함수들
  const handleDragStart = (e: React.DragEvent, blockId: string) => {
    e.dataTransfer.setData('text/plain', blockId)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e: React.DragEvent, targetBlockId: string) => {
    e.preventDefault()
    const draggedBlockId = e.dataTransfer.getData('text/plain')
    
    if (draggedBlockId === targetBlockId) return
    
    setEditorContent(prev => {
      const draggedIndex = prev.findIndex(block => block.id === draggedBlockId)
      const targetIndex = prev.findIndex(block => block.id === targetBlockId)
      
      if (draggedIndex === -1 || targetIndex === -1) return prev
      
      const newContent = [...prev]
      const [draggedBlock] = newContent.splice(draggedIndex, 1)
      newContent.splice(targetIndex, 0, draggedBlock)
      
      return newContent
    })
  }

  const uploadImages = async (): Promise<string[]> => {
    if (images.length === 0) return []

    const uploadPromises = images.map(async (file, index) => {
      const formData = new FormData()
      formData.append('file', file)

      try {
        setUploadProgress(prev => ({ ...prev, [index]: 0 }))
        
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        })

        if (!response.ok) {
          throw new Error('업로드에 실패했습니다')
        }

        const result = await response.json()
        setUploadProgress(prev => ({ ...prev, [index]: 100 }))
        
        return result.fileUrl
      } catch (error) {
        console.error('이미지 업로드 오류:', error)
        throw error
      }
    })

    return Promise.all(uploadPromises)
  }

  const handleImageUpload = async () => {
    try {
      const uploadedUrls = await uploadImages()
      uploadedUrls.forEach(url => addImageBlock(url))
      setImages([])
      setImageUrls([])
      setUploadProgress({})
    } catch (error) {
      alert('이미지 업로드에 실패했습니다')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      alert('제목을 입력해주세요')
      return
    }

    // 에디터 내용을 텍스트로 변환
    const contentText = editorContent
      .filter(block => block.type === 'text' && block.content.trim())
      .map(block => block.content)
      .join('\n\n')
    
    if (!contentText.trim()) {
      alert('내용을 입력해주세요')
      return
    }

    setIsSubmitting(true)

    try {
      // 에디터에서 이미지 URL 추출
      const imageUrls = editorContent
        .filter(block => block.type === 'image')
        .map(block => block.content)
      
      // 선택된 썸네일 이미지를 첫 번째로 설정
      let finalImageUrls = imageUrls
      if (images.length > 0 && thumbnailIndex < images.length) {
        const thumbnailImage = images[thumbnailIndex]
        const thumbnailUrl = URL.createObjectURL(thumbnailImage)
        // 썸네일을 첫 번째로, 나머지 이미지들을 뒤에 추가
        finalImageUrls = [thumbnailUrl, ...imageUrls.filter((_, index) => index !== thumbnailIndex)]
      }
      
      // 새 게시글 데이터 생성
      const newPost = {
        id: Date.now().toString(),
        title: formData.title,
        content: contentText,
        author: '현재사용자',
        category: formData.category as 'showcase' | 'qa' | 'case',
        isSecret: formData.isSecret,
        createdAt: new Date().toISOString().split('T')[0],
        viewCount: 0,
        commentCount: 0,
        likeCount: 0,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        images: finalImageUrls
      }
      
      // 실제 구현에서는 API 호출
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 성공 시 커뮤니티 페이지로 이동하면서 새 게시글 정보 전달
      const encodedPost = encodeURIComponent(JSON.stringify(newPost))
      router.push(`/community?newPost=${encodedPost}`)
    } catch (error) {
      console.error('게시글 작성에 실패했습니다:', error)
      alert('게시글 작성에 실패했습니다. 다시 시도해주세요.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const categoryOptions = [
    { value: 'showcase', label: '내 공간 자랑', description: '당신만의 독특한 공간을 공유하고 다른 사람들에게 영감을 주세요' },
    { value: 'qa', label: '전문가 Q&A', description: '질문을 하고 전문가의 조언을 받으세요' },
    { value: 'case', label: '프리미엄 공간 소개', description: '고급스러운 인테리어 공간과 시공 사례를 소개하세요' }
  ]

  return (
    <div className="min-h-screen bg-interior-50 dark:bg-interior-950">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-interior-900 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <svg className="w-16 h-16 text-interior-100 mr-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
              <h1 className="text-4xl md:text-5xl font-display font-bold">
                새로운 이야기 작성하기
              </h1>
            </div>
            <p className="text-xl text-interior-100 max-w-2xl mx-auto leading-relaxed">
              당신만의 독특한 인테리어 이야기를 공유하고 다른 사람들과 연결하세요. 
                              쇼케이스부터 전문가 Q&A까지, 다양한 형태로 참여하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Writing Form */}
          <form onSubmit={handleSubmit} className="interior-card p-8">
            {/* Category Selection */}
            <div className="mb-8">
              <label className="block text-lg font-semibold text-interior-900 dark:text-interior-100 mb-4">
                카테고리 선택
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {categoryOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`relative cursor-pointer p-4 rounded-lg border-2 transition-all duration-200 ${
                      formData.category === option.value
                        ? 'border-accent-500 bg-accent-50 dark:bg-accent-900/20'
                        : 'border-interior-200 dark:border-interior-700 hover:border-accent-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={option.value}
                      checked={formData.category === option.value}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <div className="text-lg font-medium text-interior-900 dark:text-interior-100 mb-2">
                        {option.label}
                      </div>
                      <div className="text-sm text-interior-600 dark:text-interior-400">
                        {option.description}
                      </div>
                    </div>
                    {formData.category === option.value && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {/* Title Input */}
            <div className="mb-6">
              <label htmlFor="title" className="block text-lg font-semibold text-interior-900 dark:text-interior-100 mb-3">
                제목
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="게시글의 제목을 입력하세요"
                className="interior-input text-lg"
                maxLength={100}
                required
              />
              <div className="text-right text-sm text-interior-500 dark:text-interior-400 mt-2">
                {formData.title.length}/100
              </div>
            </div>

            {/* Content Editor */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-interior-900 dark:text-interior-100 mb-3">
                내용 편집기
              </label>
              
              {/* Editor Toolbar */}
              <div className="flex flex-wrap gap-2 mb-4 p-3 bg-interior-100 dark:bg-interior-800 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    if (currentTextBlock.trim()) {
                      addTextBlock()
                    }
                  }}
                  className="interior-button bg-interior-600 hover:bg-interior-700 text-white px-4 py-2 text-sm"
                >
                  텍스트 블록 추가
                </button>
                <button
                  type="button"
                  onClick={handleImageUpload}
                  disabled={images.length === 0}
                  className="interior-button bg-accent-600 hover:bg-accent-700 text-white px-4 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  이미지 삽입
                </button>
              </div>

              {/* Current Text Input */}
              <div className="mb-4">
                <textarea
                  value={currentTextBlock}
                  onChange={(e) => setCurrentTextBlock(e.target.value)}
                  placeholder="새로운 텍스트 블록을 입력하세요..."
                  className="interior-textarea min-h-[100px] text-base"
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-interior-500 dark:text-interior-400">
                    {currentTextBlock.length}/1000
                  </span>
                  <button
                    type="button"
                    onClick={addTextBlock}
                    disabled={!currentTextBlock.trim()}
                    className="interior-button bg-interior-600 hover:bg-interior-700 text-white px-3 py-1 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    블록 추가
                  </button>
                </div>
              </div>

              {/* Editor Content Preview */}
              <div className="border border-interior-200 dark:border-interior-700 rounded-lg p-4 min-h-[200px] bg-white dark:bg-interior-900">
                <div className="text-sm text-interior-500 dark:text-interior-400 mb-3">
                  편집기 미리보기 (블록을 드래그하거나 ↑↓ 버튼으로 순서를 변경할 수 있습니다)
                </div>
                
                                 {editorContent.length === 0 ? (
                   <div className="text-center text-interior-400 dark:text-interior-500 py-8">
                     텍스트 블록이나 이미지를 추가해주세요
                   </div>
                 ) : (
                   <div className="space-y-4">
                     {editorContent.map((block, index) => (
                       <div 
                         key={block.id} 
                         className="relative group border border-interior-200 dark:border-interior-700 rounded-lg p-3 cursor-move hover:border-accent-300 transition-all duration-200"
                         draggable
                         onDragStart={(e) => handleDragStart(e, block.id)}
                         onDragOver={handleDragOver}
                         onDrop={(e) => handleDrop(e, block.id)}
                       >
                         {/* Drag Handle */}
                         <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <svg className="w-4 h-4 text-interior-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                           </svg>
                         </div>

                         {/* Block Controls */}
                         <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button
                             type="button"
                             onClick={() => moveBlock(block.id, 'up')}
                             disabled={index === 0}
                             className="w-6 h-6 bg-interior-600 text-white rounded text-xs disabled:opacity-50"
                             title="위로 이동"
                           >
                             ↑
                           </button>
                           <button
                             type="button"
                             onClick={() => moveBlock(block.id, 'down')}
                             disabled={index === editorContent.length - 1}
                             className="w-6 h-6 bg-interior-600 text-white rounded text-xs disabled:opacity-50"
                             title="아래로 이동"
                           >
                             ↓
                           </button>
                           <button
                             type="button"
                             onClick={() => removeBlock(block.id)}
                             className="w-6 h-6 bg-red-600 text-white rounded text-xs"
                             title="삭제"
                           >
                             ×
                           </button>
                         </div>

                         {/* Block Content */}
                         {block.type === 'text' ? (
                           <div className="pl-8">
                             {block.content ? (
                               <p className="text-interior-900 dark:text-interior-100 pr-20">{block.content}</p>
                             ) : (
                               <p className="text-interior-400 dark:text-interior-500 italic">빈 텍스트 블록</p>
                             )}
                           </div>
                         ) : (
                           <div className="text-center pl-8">
                             <img
                               src={block.content}
                               alt="삽입된 이미지"
                               className="max-w-full h-auto max-h-96 object-contain rounded-lg"
                             />
                           </div>
                         )}
                       </div>
                     ))}
                   </div>
                 )}
              </div>
            </div>

            {/* Image Upload */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-interior-900 dark:text-interior-100 mb-3">
                이미지 (최대 10장)
              </label>
              <div className="border-2 border-dashed border-interior-300 dark:border-interior-600 rounded-lg p-6 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <svg className="w-12 h-12 text-interior-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <div className="text-lg font-medium text-interior-600 dark:text-interior-400 mb-2">
                    이미지를 업로드하려면 클릭하세요
                  </div>
                  <div className="text-sm text-interior-500 dark:text-interior-400">
                    PNG, JPG, GIF 각각 최대 10MB
                  </div>
                </label>
              </div>
              
              {/* Image Preview */}
              {images.length === 0 ? (
                <div className="mt-4 text-center text-interior-500 dark:text-interior-400">
                  <p>이미지를 업로드하면 썸네일을 선택할 수 있습니다.</p>
                </div>
              ) : (
                <div className="mt-4">
                  <div className="mb-3">
                    <label className="block text-sm font-medium text-interior-700 dark:text-interior-300 mb-2">
                      대표 이미지 (썸네일) 선택
                    </label>
                    <div className="text-xs text-interior-500 dark:text-interior-400">
                      목록에서 보여질 대표 이미지를 선택해주세요
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((file, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`미리보기 ${index + 1}`}
                          className={`w-full h-32 object-cover rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                            thumbnailIndex === index 
                              ? 'border-accent-500 ring-2 ring-accent-200' 
                              : 'border-interior-200 dark:border-interior-700'
                          }`}
                          onClick={() => setThumbnailIndex(index)}
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                          {index + 1}
                        </div>
                        {/* Thumbnail Indicator */}
                        {thumbnailIndex === index && (
                          <div className="absolute top-2 left-2 w-6 h-6 bg-accent-500 text-white rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                        {/* Upload Progress */}
                        {uploadProgress[index] !== undefined && uploadProgress[index] < 100 && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                            <div className="text-white text-sm">업로드 중...</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-interior-500 dark:text-interior-400 mt-2">
                    {images.length}/10 이미지 선택됨 • 썸네일: {thumbnailIndex + 1}번 이미지
                  </div>
                </div>
              )}
            </div>

            {/* Tags Input */}
            <div className="mb-6">
              <label htmlFor="tags" className="block text-lg font-semibold text-interior-900 dark:text-interior-100 mb-3">
                태그
              </label>
              <input
                type="text"
                id="tags"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="쉼표로 태그를 구분하세요 (예: 거실, 모던, 리모델링)"
                className="interior-input"
              />
              <div className="text-sm text-interior-500 dark:text-interior-400 mt-2">
                관련 키워드를 태그로 추가하면 다른 사람들이 당신의 콘텐츠를 쉽게 찾을 수 있습니다.
              </div>
            </div>

            {/* Options */}
            <div className="mb-8 space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isSecret"
                  name="isSecret"
                  checked={formData.isSecret}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-accent-600 bg-interior-100 border-interior-300 rounded focus:ring-accent-500 focus:ring-2"
                />
                <label htmlFor="isSecret" className="ml-3 text-interior-900 dark:text-interior-100">
                  <span className="font-medium">비밀글</span>
                  <span className="text-sm text-interior-600 dark:text-interior-400 ml-2">
                    (로그인한 사용자만 볼 수 있음)
                  </span>
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="allowComments"
                  name="allowComments"
                  checked={formData.allowComments}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-accent-600 bg-interior-100 border-interior-300 rounded focus:ring-accent-500 focus:ring-2"
                />
                <label htmlFor="allowComments" className="ml-3 text-interior-900 dark:text-interior-100">
                  <span className="font-medium">댓글 허용</span>
                  <span className="text-sm text-interior-600 dark:text-interior-400 ml-2">
                    (다른 사용자의 댓글을 받음)
                  </span>
                </label>
              </div>
            </div>

            {/* Button Group */}
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <Link href="/community" className="interior-button-secondary text-center">
                취소
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="interior-button-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    작성 중...
                  </div>
                ) : (
                  '게시글 작성'
                )}
              </button>
            </div>
          </form>

          {/* Writing Tips */}
          <div className="interior-card p-6 mt-8">
            <h3 className="text-lg font-semibold text-interior-900 dark:text-interior-100 mb-4 flex items-center">
              <svg className="w-5 h-5 text-accent-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              작성 팁
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-interior-600 dark:text-interior-400">
              <div>
                <h4 className="font-medium text-interior-900 dark:text-interior-100 mb-2">📝 자세한 설명</h4>
                <p>인테리어 과정, 사용한 소재, 예산, 일정을 포함하면 더 많은 참여를 얻을 수 있습니다.</p>
              </div>
              <div>
                <h4 className="font-medium text-interior-900 dark:text-interior-100 mb-2">🏷️ 적절한 태그</h4>
                <p>관련 키워드를 태그로 추가하면 다른 사람들이 당신의 콘텐츠를 쉽게 발견할 수 있습니다.</p>
              </div>
              <div>
                <h4 className="font-medium text-interior-900 dark:text-interior-100 mb-2">💬 댓글 참여</h4>
                <p>댓글을 허용하여 다른 사람들과 소통하고 더 많은 통찰과 정보를 얻으세요.</p>
              </div>
              <div>
                <h4 className="font-medium text-interior-900 dark:text-interior-100 mb-2">🔒 개인정보 보호</h4>
                <p>개인적인 고민이나 민감한 내용은 비밀글로 안전하게 공유하세요.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 