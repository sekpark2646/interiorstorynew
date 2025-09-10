'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Comment {
  id: string
  content: string
  author: string
  postId: string
  postTitle: string
  parentId?: string
  isSecret: boolean
  createdAt: string
  updatedAt: string
  likeCount: number
  status: 'published' | 'hidden' | 'deleted'
  reports: number
}

export default function CommentsManagement() {
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedComments, setSelectedComments] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const commentsPerPage = 10

  useEffect(() => {
    // 더미 데이터 로드 (실제로는 API에서 가져옴)
    const loadComments = () => {
      const dummyComments: Comment[] = [
        {
          id: '1',
          content: '정말 아름다운 인테리어네요! 색상 조합이 완벽합니다.',
          author: '인테리어러버',
          postId: '1',
          postTitle: '모던 리빙룸 변신 - 우아한 미니멀리즘',
          createdAt: '2024-01-15T11:30:00Z',
          updatedAt: '2024-01-15T11:30:00Z',
          likeCount: 5,
          status: 'published',
          reports: 0,
          isSecret: false
        },
        {
          id: '2',
          content: '어떤 브랜드의 소파인지 알 수 있을까요?',
          author: '홈메이커',
          postId: '1',
          postTitle: '모던 리빙룸 변신 - 우아한 미니멀리즘',
          parentId: '1',
          createdAt: '2024-01-15T12:15:00Z',
          updatedAt: '2024-01-15T12:15:00Z',
          likeCount: 2,
          status: 'published',
          reports: 0,
          isSecret: false
        },
        {
          id: '3',
          content: '스팸 댓글입니다. 광고성 내용이 포함되어 있습니다.',
          author: '스팸사용자',
          postId: '2',
          postTitle: '주방 리모델링 후기 - 3개월 사용 소감',
          createdAt: '2024-01-15T13:45:00Z',
          updatedAt: '2024-01-15T13:45:00Z',
          likeCount: 0,
          status: 'hidden',
          reports: 3,
          isSecret: false
        },
        {
          id: '4',
          content: '비밀 댓글입니다.',
          author: '비밀사용자',
          postId: '4',
          postTitle: '비밀 게시글 - 개인 정보 포함',
          createdAt: '2024-01-14T17:20:00Z',
          updatedAt: '2024-01-14T17:20:00Z',
          likeCount: 0,
          status: 'published',
          reports: 0,
          isSecret: true
        },
        {
          id: '5',
          content: '부적절한 언어를 사용한 댓글입니다.',
          author: '문제사용자',
          postId: '3',
          postTitle: '침실 인테리어 조언 부탁드립니다',
          createdAt: '2024-01-15T14:20:00Z',
          updatedAt: '2024-01-15T14:20:00Z',
          likeCount: 0,
          status: 'deleted',
          reports: 5,
          isSecret: false
        }
      ]
      setComments(dummyComments)
      setIsLoading(false)
    }

    loadComments()
  }, [])

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      published: '게시됨',
      hidden: '숨김',
      deleted: '삭제됨'
    }
    return labels[status] || status
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      published: 'bg-green-100 text-green-800',
      hidden: 'bg-yellow-100 text-yellow-800',
      deleted: 'bg-red-100 text-red-800'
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

  const filteredComments = comments.filter(comment => {
    const matchesSearch = comment.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comment.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comment.postTitle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || comment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredComments.length / commentsPerPage)
  const startIndex = (currentPage - 1) * commentsPerPage
  const paginatedComments = filteredComments.slice(startIndex, startIndex + commentsPerPage)

  const handleSelectAll = () => {
    if (selectedComments.length === paginatedComments.length) {
      setSelectedComments([])
    } else {
      setSelectedComments(paginatedComments.map(comment => comment.id))
    }
  }

  const handleSelectComment = (commentId: string) => {
    setSelectedComments(prev => 
      prev.includes(commentId) 
        ? prev.filter(id => id !== commentId)
        : [...prev, commentId]
    )
  }

  const handleBulkAction = (action: string) => {
    if (selectedComments.length === 0) return
    
    switch (action) {
      case 'hide':
        setComments(prev => prev.map(comment => 
          selectedComments.includes(comment.id) 
            ? { ...comment, status: 'hidden' as const }
            : comment
        ))
        setSelectedComments([])
        break
      case 'show':
        setComments(prev => prev.map(comment => 
          selectedComments.includes(comment.id) 
            ? { ...comment, status: 'published' as const }
            : comment
        ))
        setSelectedComments([])
        break
      case 'delete':
        if (confirm(`선택된 ${selectedComments.length}개의 댓글을 삭제하시겠습니까?`)) {
          setComments(prev => prev.map(comment => 
            selectedComments.includes(comment.id) 
              ? { ...comment, status: 'deleted' as const }
              : comment
          ))
          setSelectedComments([])
        }
        break
    }
  }

  const handleCommentAction = (commentId: string, action: string) => {
    switch (action) {
      case 'hide':
        setComments(prev => prev.map(comment => 
          comment.id === commentId 
            ? { ...comment, status: 'hidden' as const }
            : comment
        ))
        break
      case 'show':
        setComments(prev => prev.map(comment => 
          comment.id === commentId 
            ? { ...comment, status: 'published' as const }
            : comment
        ))
        break
      case 'delete':
        if (confirm('이 댓글을 삭제하시겠습니까?')) {
          setComments(prev => prev.map(comment => 
            comment.id === commentId 
              ? { ...comment, status: 'deleted' as const }
              : comment
          ))
        }
        break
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
          <h1 className="text-3xl font-bold text-interior-900">댓글 관리</h1>
          <p className="mt-2 text-interior-600">댓글을 검토하고 관리합니다.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">💬</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">총 댓글</dt>
                <dd className="text-lg font-medium text-interior-900">{comments.length}</dd>
              </dl>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">✅</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">게시된 댓글</dt>
                <dd className="text-lg font-medium text-interior-900">
                  {comments.filter(c => c.status === 'published').length}
                </dd>
              </dl>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">👁️</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">숨겨진 댓글</dt>
                <dd className="text-lg font-medium text-interior-900">
                  {comments.filter(c => c.status === 'hidden').length}
                </dd>
              </dl>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-red-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">⚠️</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">신고된 댓글</dt>
                <dd className="text-lg font-medium text-interior-900">
                  {comments.filter(c => c.reports > 0).length}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-interior-700 mb-2">검색</label>
            <input
              type="text"
              placeholder="댓글 내용, 작성자, 게시글 제목 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
            />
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
              <option value="hidden">숨김</option>
              <option value="deleted">삭제됨</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('')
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
      {selectedComments.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-blue-800">
              {selectedComments.length}개 댓글 선택됨
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => handleBulkAction('show')}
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

      {/* Comments Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-interior-200">
            <thead className="bg-interior-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedComments.length === paginatedComments.length && paginatedComments.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-interior-300 text-interior-600 focus:ring-interior-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  댓글 내용
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  작성자
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  게시글
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  상태
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  신고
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
              {paginatedComments.map((comment) => (
                <tr key={comment.id} className="hover:bg-interior-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedComments.includes(comment.id)}
                      onChange={() => handleSelectComment(comment.id)}
                      className="rounded border-interior-300 text-interior-600 focus:ring-interior-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="text-sm text-interior-900 truncate">
                        {comment.content}
                        {comment.isSecret && <span className="ml-2 text-red-500">🔒</span>}
                        {comment.parentId && <span className="ml-2 text-blue-500">↳</span>}
                      </p>
                      <div className="flex items-center mt-1 text-xs text-interior-500">
                        <span>좋아요 {comment.likeCount}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-900">
                    {comment.author}
                  </td>
                  <td className="px-6 py-4">
                    <Link 
                      href={`/community/post/${comment.postId}`}
                      className="text-sm text-interior-600 hover:text-interior-900 truncate block max-w-xs"
                    >
                      {comment.postTitle}
                    </Link>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(comment.status)}`}>
                      {getStatusLabel(comment.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {comment.reports > 0 ? (
                      <span className="text-red-600 font-medium">{comment.reports}</span>
                    ) : (
                      <span className="text-interior-400">0</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {formatDate(comment.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      {comment.status === 'published' ? (
                        <button
                          onClick={() => handleCommentAction(comment.id, 'hide')}
                          className="text-yellow-600 hover:text-yellow-900"
                        >
                          숨김
                        </button>
                      ) : comment.status === 'hidden' ? (
                        <button
                          onClick={() => handleCommentAction(comment.id, 'show')}
                          className="text-green-600 hover:text-green-900"
                        >
                          게시
                        </button>
                      ) : null}
                      <button
                        onClick={() => handleCommentAction(comment.id, 'delete')}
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
                  <span className="font-medium">{Math.min(startIndex + commentsPerPage, filteredComments.length)}</span>
                  {' '}of{' '}
                  <span className="font-medium">{filteredComments.length}</span>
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