import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-interior-50 via-white to-interior-100 dark:from-interior-950 dark:via-interior-900 dark:to-interior-800 overflow-hidden">
        <div className="absolute inset-0 bg-interior-pattern opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <svg className="w-20 h-20 text-interior-900 dark:text-interior-100 mr-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-interior-900 dark:text-interior-100">
                Living Grounds
                <span className="block text-accent-600 dark:text-accent-400 text-3xl md:text-4xl">소개</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-interior-600 dark:text-interior-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              프리미엄 인테리어 커뮤니티를 통해 당신만의 특별한 공간을 만들어보세요. 
              전문가들과 연결하고, 영감을 주는 사례들을 공유하며, 실용적인 정보에 접근하세요.
            </p>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-br from-accent-200 to-accent-300 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-br from-warm-200 to-warm-300 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-interior-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-interior-900 dark:text-interior-100 mb-6">
              우리의 미션
            </h2>
            <p className="text-xl text-interior-600 dark:text-interior-300 max-w-3xl mx-auto">
              모든 사람이 자신만의 완벽한 공간을 만들 수 있도록 돕는 것
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="interior-card p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-semibold text-interior-900 dark:text-interior-100 mb-4">
                커뮤니티
              </h3>
              <p className="text-interior-600 dark:text-interior-300 leading-relaxed">
                모든 인테리어 애호가들이 모여 경험과 지식을 공유하는 활발한 커뮤니티를 구축합니다.
              </p>
            </div>

            <div className="interior-card p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-warm-400 to-warm-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-semibold text-interior-900 dark:text-interior-100 mb-4">
                영감
              </h3>
              <p className="text-interior-600 dark:text-interior-300 leading-relaxed">
                다양한 인테리어 사례와 창의적인 아이디어를 통해 무한한 영감을 제공합니다.
              </p>
            </div>

            <div className="interior-card p-8 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-interior-400 to-interior-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-semibold text-interior-900 dark:text-interior-100 mb-4">
                성장
              </h3>
              <p className="text-interior-600 dark:text-interior-300 leading-relaxed">
                지속적인 학습과 개발을 통해 더 나은 인테리어 솔루션을 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Introduction Section */}
      <section className="py-20 bg-interior-50 dark:bg-interior-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-interior-900 dark:text-interior-100 mb-6">
              핵심 서비스
            </h2>
            <p className="text-xl text-interior-600 dark:text-interior-300 max-w-3xl mx-auto">
              InteriorTecture가 제공하는 다양한 서비스를 발견하세요
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Community */}
            <div className="interior-card p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-display font-semibold text-interior-900 dark:text-interior-100">
                    인테리어 커뮤니티
                  </h3>
                  <p className="text-interior-500 dark:text-interior-400">자유로운 소통의 공간</p>
                </div>
              </div>
              <p className="text-interior-600 dark:text-interior-300 mb-6 leading-relaxed">
                개인 쇼케이스, 인테리어 Q&A, 시공 사례 등 다양한 주제로 소통할 수 있는 커뮤니티를 제공합니다. 
                비밀글과 비밀 댓글로 개인정보를 보호하고, 댓글과 답글을 통해 심도 있는 토론이 가능합니다.
              </p>
              <ul className="space-y-2 text-sm text-interior-600 dark:text-interior-300 mb-6">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-accent-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  쇼케이스, Q&A, 사례 연구 카테고리
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-accent-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  비밀글과 비밀 댓글
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-accent-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  댓글과 답글 시스템
                </li>
              </ul>
              <Link href="/community" className="interior-button-primary w-full text-center">
                커뮤니티 탐험하기
              </Link>
            </div>

            {/* Business Services */}
            <div className="interior-card p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-warm-400 to-warm-500 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-display font-semibold text-interior-900 dark:text-interior-100">
                    비즈니스 서비스
                  </h3>
                  <p className="text-interior-500 dark:text-interior-400">인테리어 업체를 위한 솔루션</p>
                </div>
              </div>
              <p className="text-interior-600 dark:text-interior-300 mb-6 leading-relaxed">
                인테리어 업체가 브랜드 콘텐츠를 만들고 고객과 직접 소통할 수 있는 플랫폼을 제공합니다. 
                견적 연계 프로세스를 통해 비즈니스 기회를 창출하고 전문성을 보여줄 수 있습니다.
              </p>
              <ul className="space-y-2 text-sm text-interior-600 dark:text-interior-300 mb-6">
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-accent-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  브랜드 콘텐츠 작성
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-accent-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  고객과의 직접 소통
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 text-accent-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  견적 연계 프로세스
                </li>
              </ul>
              <Link href="/business" className="interior-button-primary w-full text-center">
                비즈니스 등록하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-interior-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-interior-900 dark:text-interior-100 mb-6">
              InteriorTecture의 독특한 특징
            </h2>
            <p className="text-xl text-interior-600 dark:text-interior-300 max-w-3xl mx-auto">
              다른 플랫폼과 차별화되는 독특한 특징을 제공합니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-interior-900 dark:text-interior-100 mb-2">
                개인정보 보호
              </h3>
              <p className="text-sm text-interior-600 dark:text-interior-300">
                비밀글과 비밀 댓글로 개인정보를 안전하게 보호합니다.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-warm-400 to-warm-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-interior-900 dark:text-interior-100 mb-2">
                전문가 네트워크
              </h3>
              <p className="text-sm text-interior-600 dark:text-interior-300">
                인테리어 전문가와의 직접 소통이 가능합니다.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-interior-400 to-interior-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-interior-900 dark:text-interior-100 mb-2">
                실용적인 정보
              </h3>
              <p className="text-sm text-interior-600 dark:text-interior-300">
                실제 경험을 바탕으로 한 실용적인 인테리어 정보를 제공합니다.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-interior-900 dark:text-interior-100 mb-2">
                빠른 성장
              </h3>
              <p className="text-sm text-interior-600 dark:text-interior-300">
                지속적인 업데이트를 통해 사용자 경험을 개선합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-interior-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            오늘부터 여정을 시작하세요
          </h2>
          <p className="text-xl text-interior-100 mb-8 max-w-2xl mx-auto">
            InteriorTecture에 참여하고 당신만의 특별한 공간을 만들어보세요. 
            커뮤니티에 참여하고, 전문가들과 연결하며, 완벽한 인테리어를 완성하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/community" className="bg-white text-interior-900 hover:bg-interior-50 interior-button text-lg px-8 py-4">
              커뮤니티 탐험하기
            </Link>
            <Link href="/community/write" className="border-2 border-white text-white hover:bg-white hover:text-interior-900 interior-button text-lg px-8 py-4 transition-all duration-200">
              첫 게시글 작성하기
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
} 