'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Post {
  id: string
  title: string
  content: string
  author: string
  category: 'showcase' | 'qa' | 'case' | 'free' | 'knowhow' | 'product'
  isSecret: boolean
  createdAt: string
  updatedAt: string
  viewCount: number
  commentCount: number
  likeCount: number
  tags: string[]
  images: string[]
  status: 'published' | 'draft' | 'hidden'
}

export default function PostsManagement() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedPosts, setSelectedPosts] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 10

  useEffect(() => {
    // 더미 데이터 로드 (실제로는 API에서 가져옴)
    const loadPosts = () => {
      const dummyPosts: Post[] = [
        {
          id: '1',
          title: '모던 리빙룸 변신 - 우아한 미니멀리즘',
          content: '모던 미니멀리즘에 중점을 둔 리빙룸 리모델링을 완료했습니다...',
          author: '인테리어러버',
          category: 'showcase',
          isSecret: false,
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z',
          viewCount: 156,
          commentCount: 8,
          likeCount: 23,
          tags: ['모던', '미니멀', '리빙룸'],
          images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
          status: 'published'
        },
        {
          id: '2',
          title: '주방 리모델링 후기 - 3개월 사용 소감',
          content: '주방 리모델링을 완료한 지 3개월이 지났습니다...',
          author: '홈메이커',
          category: 'case',
          isSecret: false,
          createdAt: '2024-01-15T09:15:00Z',
          updatedAt: '2024-01-15T09:15:00Z',
          viewCount: 234,
          commentCount: 15,
          likeCount: 45,
          tags: ['주방', '리모델링', '후기'],
          images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
          status: 'published'
        },
        {
          id: '3',
          title: '침실 인테리어 조언 부탁드립니다',
          content: '침실 인테리어를 계획하고 있는데 조언을 구하고 싶습니다...',
          author: '인테리어초보',
          category: 'qa',
          isSecret: false,
          createdAt: '2024-01-15T08:45:00Z',
          updatedAt: '2024-01-15T08:45:00Z',
          viewCount: 89,
          commentCount: 12,
          likeCount: 7,
          tags: ['침실', '인테리어', '조언'],
          images: [],
          status: 'published'
        },
        {
          id: '4',
          title: '비밀 게시글 - 개인 정보 포함',
          content: '이 게시글은 비밀 게시글입니다...',
          author: '비밀사용자',
          category: 'free',
          isSecret: true,
          createdAt: '2024-01-14T16:20:00Z',
          updatedAt: '2024-01-14T16:20:00Z',
          viewCount: 5,
          commentCount: 2,
          likeCount: 1,
          tags: ['비밀'],
          images: [],
          status: 'hidden'
        },
        {
          id: '5',
          title: '초안 게시글 - 아직 미완성',
          content: '이 게시글은 아직 작성 중입니다...',
          author: '작성자',
          category: 'knowhow',
          isSecret: false,
          createdAt: '2024-01-14T14:10:00Z',
          updatedAt: '2024-01-14T14:10:00Z',
          viewCount: 0,
          commentCount: 0,
          likeCount: 0,
          tags: ['초안'],
          images: [],
          status: 'draft'
        }
      ]
      setPosts(dummyPosts)
      setIsLoading(false)
    }

    loadPosts()
  }, [])

  const getCategoryLabel = (category: string) => {
    const labels: { [key: string]: string } = {
      showcase: '쇼케이스',
      qa: 'Q&A',
      case: '시공사례',
      free: '자유게시판',
      knowhow: '노하우',
      product: '제품리뷰'
    }
    return labels[category] || category
  }

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      published: '게시됨',
      draft: '초안',
      hidden: '숨김'
    }
    return labels[status] || status
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
      hidden: 'bg-red-100 text-red-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || post.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage)

  const handleSelectAll = () => {
    if (selectedPosts.length === paginatedPosts.length) {
      setSelectedPosts([])
    } else {
      setSelectedPosts(paginatedPosts.map(post => post.id))
    }
  }

  const handleSelectPost = (postId: string) => {
    setSelectedPosts(prev => 
      prev.includes(postId) 
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    )
  }

  const handleBulkAction = (action: string) => {
    if (selectedPosts.length === 0) return
    
    switch (action) {
      case 'delete':
        if (confirm(`선택된 ${selectedPosts.length}개의 게시글을 삭제하시겠습니까?`)) {
          setPosts(prev => prev.filter(post => !selectedPosts.includes(post.id)))
          setSelectedPosts([])
        }
        break
      case 'publish':
        setPosts(prev => prev.map(post => 
          selectedPosts.includes(post.id) 
            ? { ...post, status: 'published' as const }
            : post
        ))
        setSelectedPosts([])
        break
      case 'hide':
        setPosts(prev => prev.map(post => 
          selectedPosts.includes(post.id) 
            ? { ...post, status: 'hidden' as const }
            : post
        ))
        setSelectedPosts([])
        break
    }
  }

  const handleDeletePost = (postId: string) => {
    if (confirm('이 게시글을 삭제하시겠습니까?')) {
      setPosts(prev => prev.filter(post => post.id !== postId))
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-interior-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-interior-900">게시글 관리</h1>
          <p className="mt-2 text-interior-600">게시글을 검토하고 관리합니다.</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="bg-interior-600 hover:bg-interior-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          새 게시글 작성
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-interior-700 mb-2">검색</label>
            <input
              type="text"
              placeholder="제목 또는 작성자 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-interior-700 mb-2">카테고리</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
            >
              <option value="all">모든 카테고리</option>
              <option value="showcase">쇼케이스</option>
              <option value="qa">Q&A</option>
              <option value="case">시공사례</option>
              <option value="free">자유게시판</option>
              <option value="knowhow">노하우</option>
              <option value="product">제품리뷰</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-interior-700 mb-2">상태</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
            >
              <option value="all">모든 상태</option>
              <option value="published">게시됨</option>
              <option value="draft">초안</option>
              <option value="hidden">숨김</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('')
                setCategoryFilter('all')
                setStatusFilter('all')
              }}
              className="w-full px-4 py-2 border border-interior-300 text-interior-700 rounded-md hover:bg-interior-50"
            >
              필터 초기화
            </button>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedPosts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-blue-800">
              {selectedPosts.length}개 게시글 선택됨
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => handleBulkAction('publish')}
                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
              >
                게시
              </button>
              <button
                onClick={() => handleBulkAction('hide')}
                className="px-3 py-1 bg-yellow-600 text-white text-sm rounded hover:bg-yellow-700"
              >
                숨김
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Posts Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-interior-200">
            <thead className="bg-interior-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedPosts.length === paginatedPosts.length && paginatedPosts.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-interior-300 text-interior-600 focus:ring-interior-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  게시글
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  작성자
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  카테고리
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  상태
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  조회수
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  작성일
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  작업
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-interior-200">
              {paginatedPosts.map((post) => (
                <tr key={post.id} className="hover:bg-interior-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedPosts.includes(post.id)}
                      onChange={() => handleSelectPost(post.id)}
                      className="rounded border-interior-300 text-interior-600 focus:ring-interior-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      {post.images.length > 0 && (
                        <div className="flex-shrink-0 h-10 w-10">
                          <img
                            className="h-10 w-10 rounded-lg object-cover"
                            src={post.images[0]}
                            alt=""
                          />
                        </div>
                      )}
                      <div className="ml-4">
                        <div className="text-sm font-medium text-interior-900">
                          <Link href={`/admin/posts/${post.id}`} className="hover:text-interior-600">
                            {post.title}
                            {post.isSecret && <span className="ml-2 text-red-500">🔒</span>}
                          </Link>
                        </div>
                        <div className="text-sm text-interior-500">
                          {post.tags.map(tag => `#${tag}`).join(' ')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-900">
                    {post.author}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {getCategoryLabel(post.category)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(post.status)}`}>
                      {getStatusLabel(post.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {post.viewCount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {formatDate(post.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="text-interior-600 hover:text-interior-900"
                      >
                        수정
                      </Link>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        삭제
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-interior-200 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="relative inline-flex items-center px-4 py-2 border border-interior-300 text-sm font-medium rounded-md text-interior-700 bg-white hover:bg-interior-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                이전
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="ml-3 relative inline-flex items-center px-4 py-2 border border-interior-300 text-sm font-medium rounded-md text-interior-700 bg-white hover:bg-interior-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                다음
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-interior-700">
                  <span className="font-medium">{startIndex + 1}</span>
                  {' '}~{' '}
                  <span className="font-medium">{Math.min(startIndex + postsPerPage, filteredPosts.length)}</span>
                  {' '}of{' '}
                  <span className="font-medium">{filteredPosts.length}</span>
                  {' '}결과
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-interior-300 bg-white text-sm font-medium text-interior-500 hover:bg-interior-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    이전
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        page === currentPage
                          ? 'z-10 bg-interior-50 border-interior-500 text-interior-600'
                          : 'bg-white border-interior-300 text-interior-500 hover:bg-interior-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-interior-300 bg-white text-sm font-medium text-interior-500 hover:bg-interior-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    다음
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}