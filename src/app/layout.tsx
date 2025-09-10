import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Living Grounds - 프리미엄 인테리어 커뮤니티',
  description: '개인방 자랑, 인테리어 Q&A, 시공사례를 공유하는 프리미엄 인테리어 커뮤니티',
  keywords: '인테리어, 인테리어 디자인, 인테리어 시공, 인테리어 커뮤니티, 인테리어 견적',
  authors: [{ name: 'Living Grounds' }],
  mobileWebAppCapable: 'yes',
  appleWebAppCapable: 'yes',
  appleWebAppStatusBarStyle: 'default',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0ea5e9',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} bg-interior-50 dark:bg-interior-950 bg-interior-pattern`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('DOMContentLoaded', function() {
                const mobileMenuButton = document.getElementById('mobile-menu-button');
                const mobileMenu = document.getElementById('mobile-menu');
                
                if (mobileMenuButton && mobileMenu) {
                  mobileMenuButton.addEventListener('click', function() {
                    mobileMenu.classList.toggle('hidden');
                  });
                }
              });
            `,
          }}
        />
        <div className="min-h-screen flex flex-col">
          {/* 헤더 */}
          <header className="sticky top-0 z-50 bg-white/80 dark:bg-interior-900/80 backdrop-blur-md border-b border-interior-200 dark:border-interior-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                {/* 로고 */}
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                    </svg>
                  </div>
                  <h1 className="text-2xl font-display font-semibold text-interior-900 dark:text-interior-100">
                    Living Grounds
                  </h1>
                </div>

                {/* 데스크톱 네비게이션 */}
                <nav className="hidden md:flex items-center space-x-8">
                  <Link href="/" className="text-interior-700 dark:text-interior-300 hover:text-accent-500 dark:hover:text-accent-400 transition-colors duration-200 font-medium">
                    홈
                  </Link>
                  <Link href="/community" className="text-interior-700 dark:text-interior-300 hover:text-accent-500 dark:hover:text-accent-400 transition-colors duration-200 font-medium">
                    커뮤니티
                  </Link>
                  <Link href="/about" className="text-interior-700 dark:text-interior-300 hover:text-accent-500 dark:hover:text-accent-400 transition-colors duration-200 font-medium">
                    소개
                  </Link>
                </nav>

                {/* 데스크톱 사용자 메뉴 */}
                <div className="hidden md:flex items-center space-x-4">
                  <button className="interior-button-secondary">
                    로그인
                  </button>
                  <button className="interior-button-primary">
                    회원가입
                  </button>
                </div>

                {/* 모바일 메뉴 버튼 */}
                <button className="md:hidden p-2 rounded-lg text-interior-700 dark:text-interior-300 hover:bg-interior-100 dark:hover:bg-interior-800" id="mobile-menu-button">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </header>

          {/* 모바일 메뉴 */}
          <div className="md:hidden bg-white dark:bg-interior-900 border-b border-interior-200 dark:border-interior-700 hidden" id="mobile-menu">
            <div className="px-4 py-4 space-y-4">
              <Link href="/" className="block text-interior-700 dark:text-interior-300 hover:text-accent-500 dark:hover:text-accent-400 transition-colors duration-200 font-medium py-2">
                홈
              </Link>
              <Link href="/community" className="block text-interior-700 dark:text-interior-300 hover:text-accent-500 dark:hover:text-accent-400 transition-colors duration-200 font-medium py-2">
                커뮤니티
              </Link>
              <Link href="/about" className="block text-interior-700 dark:text-interior-300 hover:text-accent-500 dark:hover:text-accent-400 transition-colors duration-200 font-medium py-2">
                소개
              </Link>
              <div className="pt-4 border-t border-interior-200 dark:border-interior-700 space-y-3">
                <button className="w-full interior-button-secondary">
                  로그인
                </button>
                <button className="w-full interior-button-primary">
                  회원가입
                </button>
              </div>
            </div>
          </div>

          {/* 메인 콘텐츠 */}
          <main className="flex-1">
            {children}
          </main>

          {/* 푸터 */}
          <footer className="bg-interior-900 dark:bg-interior-950 text-interior-100 border-t border-interior-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-display font-semibold">Living Grounds</h3>
                  </div>
                  <p className="text-interior-300 text-sm leading-relaxed max-w-md">
                    프리미엄 인테리어 커뮤니티에서 당신만의 공간을 공유하고, 
                    전문가들과 소통하며, 완벽한 인테리어를 완성해보세요.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4 text-white">서비스</h4>
                  <ul className="space-y-2 text-sm text-interior-300">
                    <li><a href="#" className="hover:text-accent-400 transition-colors">커뮤니티</a></li>
                    <li><a href="#" className="hover:text-accent-400 transition-colors">견적 문의</a></li>
                    <li><a href="#" className="hover:text-accent-400 transition-colors">전문가 매칭</a></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4 text-white">고객지원</h4>
                  <ul className="space-y-2 text-sm text-interior-300">
                    <li><a href="#" className="hover:text-accent-400 transition-colors">고객센터</a></li>
                    <li><a href="#" className="hover:text-accent-400 transition-colors">이용약관</a></li>
                    <li><a href="#" className="hover:text-accent-400 transition-colors">개인정보처리방침</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="border-t border-interior-800 mt-8 pt-8 text-center text-sm text-interior-400">
                <p>&copy; 2024 Living Grounds. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
} 