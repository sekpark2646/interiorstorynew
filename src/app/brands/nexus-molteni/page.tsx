import Header from '@/components/layout/Header';
import Link from 'next/link';
import { ArrowLeft, Phone, Mail, MapPin, Star, Award, Users, Calendar } from 'lucide-react';

export default function NexusMolteniBrandPage() {
  const portfolioItems = [
    {
      id: '1',
      title: '강남 아파트 모듈러 주방',
      area: '34평',
      style: '모던',
      cost: '9,500만원',
      duration: '14주',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '모듈러 시스템으로 구성된 34평 아파트 주방'
    },
    {
      id: '2',
      title: '서초 오피스텔 아일랜드 주방',
      area: '20평',
      style: '미니멀',
      cost: '5,200만원',
      duration: '10주',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '아일랜드가 있는 미니멀한 20평 주방'
    },
    {
      id: '3',
      title: '송파 펜트하우스 페니슐라 주방',
      area: '50평',
      style: '럭셔리',
      cost: '1억 5천만원',
      duration: '18주',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '페니슐라가 있는 럭셔리한 50평 주방'
    },
    {
      id: '4',
      title: '청담동 빌라 모듈러 주방',
      area: '28평',
      style: '클래식',
      cost: '7,800만원',
      duration: '12주',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '모듈러 시스템의 클래식한 28평 주방'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* 히어로 섹션 */}
      <section className="relative h-[70vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-30" />
        
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-6xl mx-auto px-4">
            <h1 className="text-7xl md:text-8xl font-bold mb-6 tracking-tight">Nexus Molteni & C</h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto font-light">
              Modular, fitted kitchens with an island—or peninsula that fit the style of every home.
            </p>
          </div>
        </div>
      </section>

      {/* 브랜드 비주얼 */}
      <section className="py-0">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="relative h-[60vh] lg:h-[80vh]">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Nexus Molteni & C 모듈러 주방"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-[60vh] lg:h-[80vh] bg-gray-900 flex items-center justify-center">
              <div className="text-center text-white px-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Modular Design</h2>
                <p className="text-lg text-gray-300 mb-4">모듈러 시스템으로 구성된 맞춤형 주방</p>
                <p className="text-lg text-gray-300 mb-4">아일랜드와 페니슐라를 활용한</p>
                <p className="text-lg text-gray-300 mb-8">모든 집의 스타일에 맞는 주방 솔루션</p>
                <div className="w-24 h-1 bg-white mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 브랜드 철학 */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="space-y-8">
            <div className="text-gray-600 text-lg leading-relaxed">
              <p className="mb-4">Modular, fitted kitchens with an island—or</p>
              <p className="mb-4">peninsula that fit the style of every home.</p>
              <p className="mb-4">We believe that the kitchen is the heart of the home,</p>
              <p className="mb-4">where functionality meets beauty in perfect harmony.</p>
              <p>Nexus Molteni & C creates spaces that inspire</p>
              <p>and bring families together through thoughtful design.</p>
            </div>
            
            <div className="w-24 h-px bg-gray-300 mx-auto"></div>
            
            <div className="text-gray-800 text-lg leading-relaxed">
              <p className="mb-4">모듈러, 피티드 키친과 아일랜드 또는</p>
              <p className="mb-4">모든 집의 스타일에 맞는 페니슐라.</p>
              <p className="mb-4">주방이 집의 심장부라고 믿으며,</p>
              <p className="mb-4">기능성과 아름다움이 완벽한 조화를 이루는 공간을 만듭니다.</p>
              <p>Nexus Molteni & C는 사려깊은 디자인을 통해</p>
              <p>영감을 주고 가족을 하나로 모으는 공간을 창조합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nexus Molteni & C Portfolio */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">Nexus Molteni & C Portfolio</h2>
            <div className="w-16 h-px bg-gray-400 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioItems.map((item) => (
              <div key={item.id} className="interior-space__card group">
                <div className="aspect-w-16 aspect-h-9 mb-4 overflow-hidden rounded-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{item.area}</span>
                    <span>{item.style}</span>
                    <span className="font-semibold text-gray-900">{item.cost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 시공상담 CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">시공상담하기</h2>
          <p className="text-xl text-gray-300 mb-12">Nexus Molteni & C와 함께 꿈의 모듈러 주방을 만들어보세요</p>
          <Link
            href="/reservation?company=Nexus Molteni & C"
            className="interior-space__btn--primary text-xl px-12 py-6 inline-block font-semibold"
          >
            시공상담 신청하기
          </Link>
        </div>
      </section>
    </div>
  );
}