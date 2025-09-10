'use client'

import { useState, useEffect } from 'react'

interface SiteSettings {
  siteName: string
  siteDescription: string
  allowRegistration: boolean
  allowComments: boolean
  requireEmailVerification: boolean
  maxFileSize: number
  allowedFileTypes: string[]
  maintenanceMode: boolean
  maintenanceMessage: string
  maxPostsPerDay: number
  maxCommentsPerDay: number
  autoApprovePosts: boolean
  autoApproveComments: boolean
  enableNotifications: boolean
  enableEmailNotifications: boolean
  enablePushNotifications: boolean
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: 'Living Grounds',
    siteDescription: '프리미엄 인테리어 커뮤니티',
    allowRegistration: true,
    allowComments: true,
    requireEmailVerification: true,
    maxFileSize: 10,
    allowedFileTypes: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    maintenanceMode: false,
    maintenanceMessage: '사이트 점검 중입니다. 잠시 후 다시 방문해주세요.',
    maxPostsPerDay: 10,
    maxCommentsPerDay: 50,
    autoApprovePosts: false,
    autoApproveComments: true,
    enableNotifications: true,
    enableEmailNotifications: true,
    enablePushNotifications: false
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('general')

  useEffect(() => {
    // 더미 데이터 로드 (실제로는 API에서 가져옴)
    const loadSettings = () => {
      setIsLoading(false)
    }

    loadSettings()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    // 실제로는 API 호출
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    alert('설정이 저장되었습니다.')
  }

  const handleReset = () => {
    if (confirm('설정을 기본값으로 초기화하시겠습니까?')) {
      // 기본값으로 초기화
      window.location.reload()
    }
  }

  const tabs = [
    { id: 'general', name: '일반 설정', icon: '⚙️' },
    { id: 'users', name: '사용자 설정', icon: '👥' },
    { id: 'content', name: '콘텐츠 설정', icon: '📝' },
    { id: 'notifications', name: '알림 설정', icon: '🔔' },
    { id: 'security', name: '보안 설정', icon: '🔒' }
  ]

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
          <h1 className="text-3xl font-bold text-interior-900">시스템 설정</h1>
          <p className="mt-2 text-interior-600">사이트 설정과 구성을 관리합니다.</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 border border-interior-300 text-interior-700 rounded-md hover:bg-interior-50"
          >
            초기화
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 bg-interior-600 text-white rounded-md hover:bg-interior-700 disabled:opacity-50"
          >
            {isSaving ? '저장 중...' : '저장'}
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                  activeTab === tab.id
                    ? 'bg-interior-100 text-interior-900'
                    : 'text-interior-600 hover:bg-interior-50 hover:text-interior-900'
                }`}
              >
                <span className="mr-3">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              {/* General Settings */}
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-interior-900">일반 설정</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-interior-700 mb-2">
                        사이트 이름
                      </label>
                      <input
                        type="text"
                        value={settings.siteName}
                        onChange={(e) => setSettings(prev => ({ ...prev, siteName: e.target.value }))}
                        className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-interior-700 mb-2">
                        사이트 설명
                      </label>
                      <input
                        type="text"
                        value={settings.siteDescription}
                        onChange={(e) => setSettings(prev => ({ ...prev, siteDescription: e.target.value }))}
                        className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">유지보수 모드</h4>
                        <p className="text-sm text-interior-500">사이트를 일시적으로 비활성화합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.maintenanceMode}
                          onChange={(e) => setSettings(prev => ({ ...prev, maintenanceMode: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    {settings.maintenanceMode && (
                      <div>
                        <label className="block text-sm font-medium text-interior-700 mb-2">
                          유지보수 메시지
                        </label>
                        <textarea
                          value={settings.maintenanceMessage}
                          onChange={(e) => setSettings(prev => ({ ...prev, maintenanceMessage: e.target.value }))}
                          rows={3}
                          className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* User Settings */}
              {activeTab === 'users' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-interior-900">사용자 설정</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">회원가입 허용</h4>
                        <p className="text-sm text-interior-500">새 사용자의 회원가입을 허용합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.allowRegistration}
                          onChange={(e) => setSettings(prev => ({ ...prev, allowRegistration: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">이메일 인증 필수</h4>
                        <p className="text-sm text-interior-500">회원가입 시 이메일 인증을 필수로 합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.requireEmailVerification}
                          onChange={(e) => setSettings(prev => ({ ...prev, requireEmailVerification: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-interior-700 mb-2">
                          일일 최대 게시글 수
                        </label>
                        <input
                          type="number"
                          value={settings.maxPostsPerDay}
                          onChange={(e) => setSettings(prev => ({ ...prev, maxPostsPerDay: parseInt(e.target.value) }))}
                          className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-interior-700 mb-2">
                          일일 최대 댓글 수
                        </label>
                        <input
                          type="number"
                          value={settings.maxCommentsPerDay}
                          onChange={(e) => setSettings(prev => ({ ...prev, maxCommentsPerDay: parseInt(e.target.value) }))}
                          className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Content Settings */}
              {activeTab === 'content' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-interior-900">콘텐츠 설정</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">댓글 허용</h4>
                        <p className="text-sm text-interior-500">게시글에 댓글을 달 수 있도록 허용합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.allowComments}
                          onChange={(e) => setSettings(prev => ({ ...prev, allowComments: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">게시글 자동 승인</h4>
                        <p className="text-sm text-interior-500">게시글을 자동으로 승인합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.autoApprovePosts}
                          onChange={(e) => setSettings(prev => ({ ...prev, autoApprovePosts: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">댓글 자동 승인</h4>
                        <p className="text-sm text-interior-500">댓글을 자동으로 승인합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.autoApproveComments}
                          onChange={(e) => setSettings(prev => ({ ...prev, autoApproveComments: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-interior-700 mb-2">
                          최대 파일 크기 (MB)
                        </label>
                        <input
                          type="number"
                          value={settings.maxFileSize}
                          onChange={(e) => setSettings(prev => ({ ...prev, maxFileSize: parseInt(e.target.value) }))}
                          className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-interior-700 mb-2">
                          허용된 파일 형식
                        </label>
                        <input
                          type="text"
                          value={settings.allowedFileTypes.join(', ')}
                          onChange={(e) => setSettings(prev => ({ ...prev, allowedFileTypes: e.target.value.split(', ').filter(type => type.trim()) }))}
                          className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                          placeholder="jpg, jpeg, png, gif, webp"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Notification Settings */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-interior-900">알림 설정</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">알림 활성화</h4>
                        <p className="text-sm text-interior-500">시스템 알림을 활성화합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.enableNotifications}
                          onChange={(e) => setSettings(prev => ({ ...prev, enableNotifications: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">이메일 알림</h4>
                        <p className="text-sm text-interior-500">이메일로 알림을 전송합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.enableEmailNotifications}
                          onChange={(e) => setSettings(prev => ({ ...prev, enableEmailNotifications: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-interior-900">푸시 알림</h4>
                        <p className="text-sm text-interior-500">브라우저 푸시 알림을 전송합니다.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.enablePushNotifications}
                          onChange={(e) => setSettings(prev => ({ ...prev, enablePushNotifications: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Security Settings */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-interior-900">보안 설정</h3>
                  
                  <div className="space-y-4">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <span className="text-yellow-400">⚠️</span>
                        </div>
                        <div className="ml-3">
                          <h3 className="text-sm font-medium text-yellow-800">
                            보안 경고
                          </h3>
                          <div className="mt-2 text-sm text-yellow-700">
                            <p>보안 설정을 변경하기 전에 현재 설정을 백업해두세요.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-interior-700 mb-2">
                          세션 타임아웃 (분)
                        </label>
                        <input
                          type="number"
                          defaultValue="30"
                          className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-interior-700 mb-2">
                          최대 로그인 시도 횟수
                        </label>
                        <input
                          type="number"
                          defaultValue="5"
                          className="w-full px-3 py-2 border border-interior-300 rounded-md focus:outline-none focus:ring-2 focus:ring-interior-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-medium text-interior-900">HTTPS 강제 사용</h4>
                          <p className="text-sm text-interior-500">모든 연결을 HTTPS로 강제합니다.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-medium text-interior-900">2단계 인증</h4>
                          <p className="text-sm text-interior-500">관리자 계정에 2단계 인증을 활성화합니다.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-interior-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-interior-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}