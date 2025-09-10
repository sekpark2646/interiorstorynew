'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface DashboardStats {
  totalPosts: number
  totalUsers: number
  totalComments: number
  todayPosts: number
  todayUsers: number
  todayComments: number
}

interface RecentPost {
  id: string
  title: string
  author: string
  category: string
  createdAt: string
  viewCount: number
  commentCount: number
}

interface RecentUser {
  id: string
  name: string
  email: string
  joinDate: string
  postCount: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPosts: 0,
    totalUsers: 0,
    totalComments: 0,
    todayPosts: 0,
    todayUsers: 0,
    todayComments: 0
  })
  const [recentPosts, setRecentPosts] = useState<RecentPost[]>([])
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 더미 데이터 로드 (실제로는 API에서 가져옴)
    const loadDashboardData = () => {
      setStats({
        totalPosts: 1247,
        totalUsers: 892,
        totalComments: 3456,
        todayPosts: 23,
        todayUsers: 12,
        todayComments: 89
      })

      setRecentPosts([
        {
          id: '1',
          title: '모던 리빙룸 변신 - 우아한 미니멀리즘',
          author: '인테리어러버',
          category: 'showcase',
          createdAt: '2024-01-15T10:30:00Z',
          viewCount: 156,
          commentCount: 8
        },
        {
          id: '2',
          title: '주방 리모델링 후기 - 3개월 사용 소감',
          author: '홈메이커',
          category: 'case',
          createdAt: '2024-01-15T09:15:00Z',
          viewCount: 234,
          commentCount: 15
        },
        {
          id: '3',
          title: '침실 인테리어 조언 부탁드립니다',
          author: '인테리어초보',
          category: 'qa',
          createdAt: '2024-01-15T08:45:00Z',
          viewCount: 89,
          commentCount: 12
        }
      ])

      setRecentUsers([
        {
          id: '1',
          name: '인테리어러버',
          email: 'interior@example.com',
          joinDate: '2024-01-15T10:30:00Z',
          postCount: 5
        },
        {
          id: '2',
          name: '홈메이커',
          email: 'homemaker@example.com',
          joinDate: '2024-01-15T09:15:00Z',
          postCount: 3
        },
        {
          id: '3',
          name: '인테리어초보',
          email: 'beginner@example.com',
          joinDate: '2024-01-15T08:45:00Z',
          postCount: 1
        }
      ])

      setIsLoading(false)
    }

    loadDashboardData()
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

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
      <div>
        <h1 className="text-3xl font-bold text-interior-900">대시보드</h1>
        <p className="mt-2 text-interior-600">Living Grounds 관리자 대시보드에 오신 것을 환영합니다.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Posts */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm">📝</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-interior-500 truncate">총 게시글</dt>
                  <dd className="text-lg font-medium text-interior-900">{stats.totalPosts.toLocaleString()}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-interior-50 px-5 py-3">
            <div className="text-sm">
              <span className="font-medium text-interior-600">오늘 +{stats.todayPosts}</span>
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm">👥</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-interior-500 truncate">총 사용자</dt>
                  <dd className="text-lg font-medium text-interior-900">{stats.totalUsers.toLocaleString()}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-interior-50 px-5 py-3">
            <div className="text-sm">
              <span className="font-medium text-interior-600">오늘 +{stats.todayUsers}</span>
            </div>
          </div>
        </div>

        {/* Total Comments */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                  <span className="text-white text-sm">💬</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-interior-500 truncate">총 댓글</dt>
                  <dd className="text-lg font-medium text-interior-900">{stats.totalComments.toLocaleString()}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-interior-50 px-5 py-3">
            <div className="text-sm">
              <span className="font-medium text-interior-600">오늘 +{stats.todayComments}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Posts */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-interior-900 mb-4">최근 게시글</h3>
            <div className="flow-root">
              <ul className="-my-5 divide-y divide-interior-200">
                {recentPosts.map((post) => (
                  <li key={post.id} className="py-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-interior-100 rounded-full flex items-center justify-center">
                          <span className="text-interior-600 text-sm font-medium">
                            {getCategoryLabel(post.category).charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-interior-900 truncate">
                          <Link href={`/admin/posts/${post.id}`} className="hover:text-interior-600">
                            {post.title}
                          </Link>
                        </p>
                        <p className="text-sm text-interior-500">
                          {post.author} • {formatDate(post.createdAt)}
                        </p>
                        <div className="flex space-x-4 text-xs text-interior-400">
                          <span>조회 {post.viewCount}</span>
                          <span>댓글 {post.commentCount}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <Link
                href="/admin/posts"
                className="w-full flex justify-center items-center px-4 py-2 border border-interior-300 shadow-sm text-sm font-medium rounded-md text-interior-700 bg-white hover:bg-interior-50"
              >
                모든 게시글 보기
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-interior-900 mb-4">최근 가입 사용자</h3>
            <div className="flow-root">
              <ul className="-my-5 divide-y divide-interior-200">
                {recentUsers.map((user) => (
                  <li key={user.id} className="py-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 bg-interior-100 rounded-full flex items-center justify-center">
                          <span className="text-interior-600 text-sm font-medium">
                            {user.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-interior-900 truncate">
                          <Link href={`/admin/users/${user.id}`} className="hover:text-interior-600">
                            {user.name}
                          </Link>
                        </p>
                        <p className="text-sm text-interior-500 truncate">{user.email}</p>
                        <div className="flex space-x-4 text-xs text-interior-400">
                          <span>가입 {formatDate(user.joinDate)}</span>
                          <span>게시글 {user.postCount}</span>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <Link
                href="/admin/users"
                className="w-full flex justify-center items-center px-4 py-2 border border-interior-300 shadow-sm text-sm font-medium rounded-md text-interior-700 bg-white hover:bg-interior-50"
              >
                모든 사용자 보기
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-interior-900 mb-4">빠른 작업</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/admin/posts/new"
              className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-interior-500 rounded-lg border border-interior-200 hover:border-interior-300"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-blue-50 text-blue-700 ring-4 ring-white">
                  📝
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  새 게시글 작성
                </h3>
                <p className="mt-2 text-sm text-interior-500">
                  관리자 권한으로 새 게시글을 작성합니다.
                </p>
              </div>
            </Link>

            <Link
              href="/admin/users"
              className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-interior-500 rounded-lg border border-interior-200 hover:border-interior-300"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                  👥
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  사용자 관리
                </h3>
                <p className="mt-2 text-sm text-interior-500">
                  사용자 계정을 관리하고 권한을 설정합니다.
                </p>
              </div>
            </Link>

            <Link
              href="/admin/comments"
              className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-interior-500 rounded-lg border border-interior-200 hover:border-interior-300"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-700 ring-4 ring-white">
                  💬
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  댓글 관리
                </h3>
                <p className="mt-2 text-sm text-interior-500">
                  댓글을 검토하고 관리합니다.
                </p>
              </div>
            </Link>

            <Link
              href="/admin/settings"
              className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-interior-500 rounded-lg border border-interior-200 hover:border-interior-300"
            >
              <div>
                <span className="rounded-lg inline-flex p-3 bg-gray-50 text-gray-700 ring-4 ring-white">
                  ⚙️
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-lg font-medium">
                  <span className="absolute inset-0" aria-hidden="true" />
                  시스템 설정
                </h3>
                <p className="mt-2 text-sm text-interior-500">
                  사이트 설정과 구성을 관리합니다.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}