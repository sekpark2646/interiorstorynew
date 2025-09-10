'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'moderator' | 'user' | 'business'
  status: 'active' | 'inactive' | 'banned'
  joinDate: string
  lastLogin: string
  postCount: number
  commentCount: number
  likeCount: number
  avatar?: string
  bio?: string
}

export default function UsersManagement() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const usersPerPage = 10

  useEffect(() => {
    // 더미 데이터 로드 (실제로는 API에서 가져옴)
    const loadUsers = () => {
      const dummyUsers: User[] = [
        {
          id: '1',
          name: '관리자',
          email: 'admin@livinggrounds.com',
          role: 'admin',
          status: 'active',
          joinDate: '2024-01-01T00:00:00Z',
          lastLogin: '2024-01-15T10:30:00Z',
          postCount: 45,
          commentCount: 123,
          likeCount: 567,
          bio: 'Living Grounds 관리자입니다.'
        },
        {
          id: '2',
          name: '인테리어러버',
          email: 'interior@example.com',
          role: 'user',
          status: 'active',
          joinDate: '2024-01-10T08:15:00Z',
          lastLogin: '2024-01-15T09:45:00Z',
          postCount: 12,
          commentCount: 45,
          likeCount: 89,
          bio: '인테리어를 사랑하는 사람입니다.'
        },
        {
          id: '3',
          name: '홈메이커',
          email: 'homemaker@example.com',
          role: 'business',
          status: 'active',
          joinDate: '2024-01-12T14:20:00Z',
          lastLogin: '2024-01-15T08:30:00Z',
          postCount: 8,
          commentCount: 23,
          likeCount: 67,
          bio: '홈 인테리어 전문가입니다.'
        },
        {
          id: '4',
          name: '인테리어초보',
          email: 'beginner@example.com',
          role: 'user',
          status: 'active',
          joinDate: '2024-01-14T16:45:00Z',
          lastLogin: '2024-01-15T07:20:00Z',
          postCount: 3,
          commentCount: 12,
          likeCount: 15,
          bio: '인테리어를 배우고 있는 초보자입니다.'
        },
        {
          id: '5',
          name: '스팸사용자',
          email: 'spam@example.com',
          role: 'user',
          status: 'banned',
          joinDate: '2024-01-13T11:30:00Z',
          lastLogin: '2024-01-14T15:20:00Z',
          postCount: 0,
          commentCount: 0,
          likeCount: 0,
          bio: '스팸 계정으로 차단되었습니다.'
        },
        {
          id: '6',
          name: '비활성사용자',
          email: 'inactive@example.com',
          role: 'user',
          status: 'inactive',
          joinDate: '2024-01-05T09:15:00Z',
          lastLogin: '2024-01-10T12:30:00Z',
          postCount: 2,
          commentCount: 5,
          likeCount: 8,
          bio: '오랫동안 활동하지 않는 사용자입니다.'
        }
      ]
      setUsers(dummyUsers)
      setIsLoading(false)
    }

    loadUsers()
  }, [])

  const getRoleLabel = (role: string) => {
    const labels: { [key: string]: string } = {
      admin: '관리자',
      moderator: '모더레이터',
      user: '일반 사용자',
      business: '비즈니스'
    }
    return labels[role] || role
  }

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      admin: 'bg-red-100 text-red-800',
      moderator: 'bg-blue-100 text-blue-800',
      user: 'bg-green-100 text-green-800',
      business: 'bg-purple-100 text-purple-800'
    }
    return colors[role] || 'bg-gray-100 text-gray-800'
  }

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      active: '활성',
      inactive: '비활성',
      banned: '차단됨'
    }
    return labels[status] || status
  }

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-yellow-100 text-yellow-800',
      banned: 'bg-red-100 text-red-800'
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

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage)
  const startIndex = (currentPage - 1) * usersPerPage
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage)

  const handleSelectAll = () => {
    if (selectedUsers.length === paginatedUsers.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(paginatedUsers.map(user => user.id))
    }
  }

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleBulkAction = (action: string) => {
    if (selectedUsers.length === 0) return
    
    switch (action) {
      case 'ban':
        if (confirm(`선택된 ${selectedUsers.length}명의 사용자를 차단하시겠습니까?`)) {
          setUsers(prev => prev.map(user => 
            selectedUsers.includes(user.id) 
              ? { ...user, status: 'banned' as const }
              : user
          ))
          setSelectedUsers([])
        }
        break
      case 'activate':
        setUsers(prev => prev.map(user => 
          selectedUsers.includes(user.id) 
            ? { ...user, status: 'active' as const }
            : user
        ))
        setSelectedUsers([])
        break
      case 'delete':
        if (confirm(`선택된 ${selectedUsers.length}명의 사용자를 삭제하시겠습니까?`)) {
          setUsers(prev => prev.filter(user => !selectedUsers.includes(user.id)))
          setSelectedUsers([])
        }
        break
    }
  }

  const handleUserAction = (userId: string, action: string) => {
    switch (action) {
      case 'ban':
        if (confirm('이 사용자를 차단하시겠습니까?')) {
          setUsers(prev => prev.map(user => 
            user.id === userId 
              ? { ...user, status: 'banned' as const }
              : user
          ))
        }
        break
      case 'activate':
        setUsers(prev => prev.map(user => 
          user.id === userId 
            ? { ...user, status: 'active' as const }
            : user
        ))
        break
      case 'delete':
        if (confirm('이 사용자를 삭제하시겠습니까?')) {
          setUsers(prev => prev.filter(user => user.id !== userId))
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
          <h1 className="text-3xl font-bold text-interior-900">사용자 관리</h1>
          <p className="mt-2 text-interior-600">사용자 계정을 관리하고 권한을 설정합니다.</p>
        </div>
        <Link
          href="/admin/users/new"
          className="bg-interior-600 hover:bg-interior-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          새 사용자 추가
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">👥</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">총 사용자</dt>
                <dd className="text-lg font-medium text-interior-900">{users.length}</dd>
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
                <dt className="text-sm font-medium text-interior-500 truncate">활성 사용자</dt>
                <dd className="text-lg font-medium text-interior-900">
                  {users.filter(u => u.status === 'active').length}
                </dd>
              </dl>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">🏢</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">비즈니스</dt>
                <dd className="text-lg font-medium text-interior-900">
                  {users.filter(u => u.role === 'business').length}
                </dd>
              </dl>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-red-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">🚫</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">차단된 사용자</dt>
                <dd className="text-lg font-medium text-interior-900">
                  {users.filter(u => u.status === 'banned').length}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-interior-700 mb-2">검색</label>
            <input
              type="text"
              placeholder="이름 또는 이메일 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-interior-700 mb-2">역할</label>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
            >
              <option value="all">모든 역할</option>
              <option value="admin">관리자</option>
              <option value="moderator">모더레이터</option>
              <option value="user">일반 사용자</option>
              <option value="business">비즈니스</option>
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
              <option value="active">활성</option>
              <option value="inactive">비활성</option>
              <option value="banned">차단됨</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('')
                setRoleFilter('all')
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
      {selectedUsers.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-blue-800">
              {selectedUsers.length}명 사용자 선택됨
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => handleBulkAction('activate')}
                className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
              >
                활성화
              </button>
              <button
                onClick={() => handleBulkAction('ban')}
                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
              >
                차단
              </button>
              <button
                onClick={() => handleBulkAction('delete')}
                className="px-3 py-1 bg-red-800 text-white text-sm rounded hover:bg-red-900"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-interior-200">
            <thead className="bg-interior-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === paginatedUsers.length && paginatedUsers.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-interior-300 text-interior-600 focus:ring-interior-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  사용자
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  이메일
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  역할
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  상태
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  활동
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  가입일
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  작업
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-interior-200">
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-interior-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => handleSelectUser(user.id)}
                      className="rounded border-interior-300 text-interior-600 focus:ring-interior-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-interior-100 flex items-center justify-center">
                          <span className="text-interior-600 text-sm font-medium">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-interior-900">
                          <Link href={`/admin/users/${user.id}`} className="hover:text-interior-600">
                            {user.name}
                          </Link>
                        </div>
                        {user.bio && (
                          <div className="text-sm text-interior-500 truncate max-w-xs">
                            {user.bio}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-900">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.role)}`}>
                      {getRoleLabel(user.role)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>
                      {getStatusLabel(user.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    <div className="space-y-1">
                      <div>게시글: {user.postCount}</div>
                      <div>댓글: {user.commentCount}</div>
                      <div>좋아요: {user.likeCount}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {formatDate(user.joinDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link
                        href={`/admin/users/${user.id}/edit`}
                        className="text-interior-600 hover:text-interior-900"
                      >
                        수정
                      </Link>
                      {user.status === 'active' ? (
                        <button
                          onClick={() => handleUserAction(user.id, 'ban')}
                          className="text-red-600 hover:text-red-900"
                        >
                          차단
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUserAction(user.id, 'activate')}
                          className="text-green-600 hover:text-green-900"
                        >
                          활성화
                        </button>
                      )}
                      <button
                        onClick={() => handleUserAction(user.id, 'delete')}
                        className="text-red-800 hover:text-red-900"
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
                  <span className="font-medium">{Math.min(startIndex + usersPerPage, filteredUsers.length)}</span>
                  {' '}of{' '}
                  <span className="font-medium">{filteredUsers.length}</span>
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