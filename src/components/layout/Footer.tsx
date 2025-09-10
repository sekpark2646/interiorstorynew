import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 브랜드 정보 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold">LG전자 Home Style 인테리어 이야기</span>
            </div>
            <p className="text-gray-400 text-sm">
              프리미엄 인테리어 커뮤니티 플랫폼으로<br />
              고객의 꿈을 현실로 만드는 특별한 공간
            </p>
          </div>

          {/* 서비스 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">서비스</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Interior Portfolio</Link></li>
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">My Space</Link></li>
                <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Consulting</Link></li>
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Style & Tip</Link></li>
            </ul>
          </div>

          {/* 파트너 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">파트너</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/brands/mmk" className="text-gray-400 hover:text-white transition-colors">MMK</Link></li>
                <li><Link href="/brands/lx-hausys" className="text-gray-400 hover:text-white transition-colors">LX Z:IN</Link></li>
                <li><Link href="/brands/levit" className="text-gray-400 hover:text-white transition-colors">LIVART</Link></li>
            </ul>
          </div>

          {/* 연락처 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">연락처</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📞 02-1234-5678</p>
              <p>📧 info@interior-space.com</p>
              <p>📍 서울시 강남구 테헤란로 123</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 인테리어 공간. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}