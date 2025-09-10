'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AXORBrandPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span className="font-medium">뒤로가기</span>
          </Link>
          <h2 className="text-xl font-bold text-gray-900">AXOR 브랜드</h2>
          <div className="w-24"></div>
        </div>
      </div>

      {/* 히어로 섹션 */}
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="AXOR 브랜드"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">AXOR</h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
              디자이너 욕실 브랜드
            </p>
          </div>
        </div>
      </div>

      {/* 브랜드 소개 */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">AXOR Philosophy</h2>
            <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                AXOR는 1993년 독일에서 시작되어 Avantgarde(아방가르드)-Personalisation(개인화)-Perfection(완벽함)을 핵심 가치로 발전한 디자이너 욕실 브랜드입니다.
              </p>
              <p>
                혁신적인 디자인과 최고의 품질로 개인의 라이프스타일을 반영한 욕실 공간을 창조합니다.
              </p>
              <p>
                AXOR는 단순한 제품을 넘어서 개인의 감성과 취향을 표현할 수 있는 아트워크를 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 브랜드 비주얼 */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="AXOR 욕실"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">AXOR Collection</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                독일의 정밀한 제조 기술과 혁신적인 디자인이 만나 탄생한 AXOR 컬렉션은 
                욕실 공간을 예술 작품으로 변화시킵니다.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  혁신적인 디자인과 기능성의 완벽한 조화
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  개인의 라이프스타일에 맞는 맞춤형 솔루션
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  최고급 소재와 정밀한 제조 공정
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  지속가능한 친환경 기술 적용
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 포트폴리오 */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">AXOR Portfolio</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group">
              <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg mb-4">
                <Image
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="AXOR 욕실 1"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">럭셔리 욕실</h3>
            </div>
            <div className="group">
              <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg mb-4">
                <Image
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="AXOR 욕실 2"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">모던 욕실</h3>
            </div>
            <div className="group">
              <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg mb-4">
                <Image
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="AXOR 욕실 3"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">미니멀 욕실</h3>
            </div>
          </div>
        </div>
      </div>

      {/* 시공상담 CTA */}
      <div className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">AXOR와 함께하는 프리미엄 욕실</h2>
          <p className="text-lg text-gray-600 mb-8">
            독일의 정밀한 제조 기술과 혁신적인 디자인으로 완성하는 특별한 욕실 공간
          </p>
          <Link
            href="/reservation?company=AXOR"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            시공상담 문의하기
          </Link>
        </div>
      </div>
    </div>
  );
}