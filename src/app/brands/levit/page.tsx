import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowLeft, Phone, Mail, MapPin, Star, Award, Users, Calendar, Building, Palette, Lightbulb } from 'lucide-react';

export default function LevitBrandPage() {
  const portfolioItems = [
    {
      id: '1',
      title: '강남 카페',
      area: '60㎡',
      style: '모던 미니멀',
      cost: '2,200만원',
      duration: '5주',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '60㎡ 카페의 모던하고 미니멀한 인테리어'
    },
    {
      id: '2',
      title: '사무실 리모델링',
      area: '120㎡',
      style: '비즈니스',
      cost: '3,800만원',
      duration: '6주',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '120㎡ 사무공간의 효율적인 리모델링'
    },
    {
      id: '3',
      title: '레스토랑',
      area: '80㎡',
      style: '인더스트리얼',
      cost: '4,500만원',
      duration: '8주',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '80㎡ 레스토랑의 인더스트리얼 스타일 인테리어'
    }
  ];

  const services = [
    {
      title: '상업공간 인테리어',
      description: '카페, 레스토랑, 매장 인테리어',
      features: ['브랜드 아이덴티티', '고객 경험', '기능성']
    },
    {
      title: '사무공간 디자인',
      description: '오피스, 회의실, 라운지 인테리어',
      features: ['업무 효율성', '협업 공간', '모던 디자인']
    },
    {
      title: '리모델링 전문',
      description: '기존 공간의 새로운 가능성 발견',
      features: ['공간 재구성', '비용 절약', '빠른 시공']
    },
    {
      title: '브랜드 컨설팅',
      description: '공간을 통한 브랜드 스토리텔링',
      features: ['브랜드 분석', '공간 기획', '디자인 가이드']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* 히어로 섹션 */}
      <section className="relative h-[50vh] md:h-[55vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">LIVART</h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-blue-300">
              상업 공간 인테리어
            </h2>
            <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
              다양한 상업 공간의 브랜드 아이덴티티를 구현하며,<br />
              고객의 비즈니스 성공을 위한 공간 솔루션을 제공합니다.
            </p>
            <Link
              href="/reservation?company=LIVART"
              className="interior-space__btn--primary text-lg px-8 py-4 inline-block"
            >
              상담 예약하기
            </Link>
          </div>
        </div>
      </section>

      {/* 브랜드 소개 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LIVART 브랜드 스토리</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              상업 공간의 특성을 이해하고 브랜드의 가치를 공간으로 표현하며, 
              고객과 직원 모두가 만족하는 효율적인 공간을 만드는 전문 기업입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">상업공간 전문</h3>
              <p className="text-gray-600">카페, 레스토랑, 매장 등 다양한 상업공간 경험</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">브랜드 아이덴티티</h3>
              <p className="text-gray-600">공간을 통한 브랜드 스토리텔링과 가치 전달</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">혁신적 접근</h3>
              <p className="text-gray-600">창의적 아이디어로 공간의 새로운 가능성 발견</p>
            </div>
          </div>
        </div>
      </section>

      {/* 서비스 소개 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LIVART 서비스</h2>
            <p className="text-lg text-gray-600">상업공간 특화 인테리어 솔루션을 제공합니다</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="interior-space__card">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-orange-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 포트폴리오 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LIVART 최우수 포트폴리오</h2>
            <p className="text-lg text-gray-600">상업공간의 성공 사례</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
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
                  
                  <div className="pt-4">
                    <Link
                      href={`/portfolio/${item.id}`}
                      className="w-full interior-space__btn--secondary text-center block"
                    >
                      상세보기
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 연락처 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LIVART 연락처</h2>
            <p className="text-lg text-gray-600">상업공간 인테리어 상담을 받아보세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">전화 문의</h3>
              <p className="text-gray-600">02-3456-7890</p>
              <p className="text-sm text-gray-500">평일 09:00 - 18:00</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">이메일 문의</h3>
              <p className="text-gray-600">levit@interior-space.com</p>
              <p className="text-sm text-gray-500">24시간 접수 가능</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">방문 상담</h3>
              <p className="text-gray-600">서울시 강남구 테헤란로 789</p>
              <p className="text-sm text-gray-500">예약 후 방문 가능</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/reservation?company=LIVART"
              className="interior-space__btn--primary text-lg px-8 py-4 inline-block"
            >
              무료 상담 신청하기
            </Link>
          </div>
        </div>
      </section>

      {/* 뒤로가기 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-orange-600 hover:text-orange-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          메인으로 돌아가기
        </Link>
      </div>

      <Footer />
    </div>
  );
}