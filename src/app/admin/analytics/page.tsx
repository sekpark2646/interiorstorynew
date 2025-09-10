'use client'

import { useState, useEffect } from 'react'

interface AnalyticsData {
  totalUsers: number
  totalPosts: number
  totalComments: number
  monthlyUsers: number
  monthlyPosts: number
  monthlyComments: number
  topCategories: { category: string; count: number }[]
  topUsers: { name: string; postCount: number; commentCount: number }[]
  dailyStats: { date: string; users: number; posts: number; comments: number }[]
}

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalUsers: 0,
    totalPosts: 0,
    totalComments: 0,
    monthlyUsers: 0,
    monthlyPosts: 0,
    monthlyComments: 0,
    topCategories: [],
    topUsers: [],
    dailyStats: []
  })
  const [isLoading, setIsLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30days')

  useEffect(() => {
    // 더미 데이터 로드 (실제로는 API에서 가져옴)
    const loadAnalytics = () => {
      setAnalytics({
        totalUsers: 1247,
        totalPosts: 892,
        totalComments: 3456,
        monthlyUsers: 156,
        monthlyPosts: 89,
        monthlyComments: 234,
        topCategories: [
          { category: 'showcase', count: 234 },
          { category: 'qa', count: 189 },
          { category: 'case', count: 156 },
          { category: 'free', count: 123 },
          { category: 'knowhow', count: 98 },
          { category: 'product', count: 67 }
        ],
        topUsers: [
          { name: '인테리어러버', postCount: 45, commentCount: 123 },
          { name: '홈메이커', postCount: 38, commentCount: 89 },
          { name: '디자인러버', postCount: 32, commentCount: 67 },
          { name: '인테리어초보', postCount: 28, commentCount: 45 },
          { name: '스타일마스터', postCount: 25, commentCount: 56 }
        ],
        dailyStats: [
          { date: '2024-01-01', users: 12, posts: 8, comments: 23 },
          { date: '2024-01-02', users: 15, posts: 12, comments: 34 },
          { date: '2024-01-03', users: 18, posts: 15, comments: 28 },
          { date: '2024-01-04', users: 22, posts: 18, comments: 41 },
          { date: '2024-01-05', users: 19, posts: 14, comments: 32 },
          { date: '2024-01-06', users: 25, posts: 21, comments: 45 },
          { date: '2024-01-07', users: 28, posts: 24, comments: 52 },
          { date: '2024-01-08', users: 31, posts: 27, comments: 48 },
          { date: '2024-01-09', users: 26, posts: 22, comments: 39 },
          { date: '2024-01-10', users: 29, posts: 25, comments: 44 },
          { date: '2024-01-11', users: 33, posts: 28, comments: 51 },
          { date: '2024-01-12', users: 35, posts: 31, comments: 58 },
          { date: '2024-01-13', users: 32, posts: 29, comments: 55 },
          { date: '2024-01-14', users: 37, posts: 33, comments: 62 },
          { date: '2024-01-15', users: 41, posts: 36, comments: 68 }
        ]
      })
      setIsLoading(false)
    }

    loadAnalytics()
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric'
    })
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
          <h1 className="text-3xl font-bold text-interior-900">통계 분석</h1>
          <p className="mt-2 text-interior-600">사이트 사용 통계와 분석 데이터를 확인합니다.</p>
        </div>
        <div className="flex space-x-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
          >
            <option value="7days">최근 7일</option>
            <option value="30days">최근 30일</option>
            <option value="90days">최근 90일</option>
            <option value="1year">최근 1년</option>
          </select>
          <button className="px-4 py-2 bg-interior-600 text-white rounded-md hover:bg-interior-700">
            데이터 내보내기
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                <dd className="text-2xl font-bold text-interior-900">{analytics.totalUsers.toLocaleString()}</dd>
                <dd className="text-sm text-green-600">+{analytics.monthlyUsers} 이번 달</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">📝</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">총 게시글</dt>
                <dd className="text-2xl font-bold text-interior-900">{analytics.totalPosts.toLocaleString()}</dd>
                <dd className="text-sm text-green-600">+{analytics.monthlyPosts} 이번 달</dd>
              </dl>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-purple-500 rounded-md flex items-center justify-center">
                <span className="text-white text-sm">💬</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-interior-500 truncate">총 댓글</dt>
                <dd className="text-2xl font-bold text-interior-900">{analytics.totalComments.toLocaleString()}</dd>
                <dd className="text-sm text-green-600">+{analytics.monthlyComments} 이번 달</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Activity Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-interior-900 mb-4">일별 활동 현황</h3>
          <div className="space-y-4">
            {analytics.dailyStats.slice(-7).map((stat, index) => (
              <div key={stat.date} className="flex items-center justify-between">
                <div className="text-sm text-interior-600">{formatDate(stat.date)}</div>
                <div className="flex space-x-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span>사용자 {stat.users}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span>게시글 {stat.posts}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                    <span>댓글 {stat.comments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Categories */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-interior-900 mb-4">인기 카테고리</h3>
          <div className="space-y-3">
            {analytics.topCategories.map((category, index) => (
              <div key={category.category} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-interior-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-xs font-medium text-interior-600">{index + 1}</span>
                  </div>
                  <span className="text-sm text-interior-900">{getCategoryLabel(category.category)}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-24 bg-interior-200 rounded-full h-2 mr-3">
                    <div 
                      className="bg-interior-600 h-2 rounded-full" 
                      style={{ width: `${(category.count / analytics.topCategories[0].count) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-interior-600">{category.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Users */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-interior-900 mb-4">활발한 사용자</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-interior-200">
            <thead className="bg-interior-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  순위
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  사용자
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  게시글 수
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  댓글 수
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-interior-500 uppercase tracking-wider">
                  총 활동
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-interior-200">
              {analytics.topUsers.map((user, index) => (
                <tr key={user.name} className="hover:bg-interior-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-interior-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-interior-600">{index + 1}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-interior-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {user.postCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-interior-500">
                    {user.commentCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-interior-900">
                    {user.postCount + user.commentCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Growth Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-interior-900 mb-4">사용자 증가율</h3>
          <div className="text-3xl font-bold text-green-600 mb-2">
            +{((analytics.monthlyUsers / analytics.totalUsers) * 100).toFixed(1)}%
          </div>
          <p className="text-sm text-interior-500">이번 달 신규 사용자</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-interior-900 mb-4">게시글 증가율</h3>
          <div className="text-3xl font-bold text-green-600 mb-2">
            +{((analytics.monthlyPosts / analytics.totalPosts) * 100).toFixed(1)}%
          </div>
          <p className="text-sm text-interior-500">이번 달 신규 게시글</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-medium text-interior-900 mb-4">댓글 증가율</h3>
          <div className="text-3xl font-bold text-green-600 mb-2">
            +{((analytics.monthlyComments / analytics.totalComments) * 100).toFixed(1)}%
          </div>
          <p className="text-sm text-interior-500">이번 달 신규 댓글</p>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-interior-900 mb-4">데이터 내보내기</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center px-4 py-2 border border-interior-300 rounded-md text-interior-700 hover:bg-interior-50">
            <span className="mr-2">📊</span>
            Excel 파일 다운로드
          </button>
          <button className="flex items-center justify-center px-4 py-2 border border-interior-300 rounded-md text-interior-700 hover:bg-interior-50">
            <span className="mr-2">📈</span>
            PDF 리포트 생성
          </button>
          <button className="flex items-center justify-center px-4 py-2 border border-interior-300 rounded-md text-interior-700 hover:bg-interior-50">
            <span className="mr-2">📋</span>
            CSV 데이터 내보내기
          </button>
        </div>
      </div>
    </div>
  )
}