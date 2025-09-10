import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowLeft, Phone, Mail, MapPin, Star, Award, Users, Calendar, Zap, Leaf, Cpu } from 'lucide-react';

export default function LXHausysBrandPage() {
  const portfolioItems = [
    {
      id: '1',
      title: '스마트 아파트',
      area: '84㎡',
      style: 'IoT 통합',
      cost: '3,500만원',
      duration: '8주',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '84㎡ 3룸 2욕 아파트의 IoT 기반 지능형 인테리어'
    },
    {
      id: '2',
      title: '친환경 카페',
      area: '60㎡',
      style: '재활용 소재',
      cost: '2,200만원',
      duration: '5주',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '재활용 소재를 활용한 친환경 카페 인테리어'
    },
    {
      id: '3',
      title: '오피스 리모델링',
      area: '150㎡',
      style: '효율성 극대화',
      cost: '4,500만원',
      duration: '8주',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-0.3&auto=format&fit=crop&w=800&q=80',
      description: '기존 공간의 새로운 가능성을 발견한 리모델링'
    }
  ];

  const services = [
    {
      title: '스마트 홈 인테리어',
      description: 'IoT 기반 지능형 공간 구현',
      features: ['스마트 조명', '자동화 시스템', '에너지 효율']
    },
    {
      title: '친환경 주거공간',
      description: '에코 소재 활용 인테리어',
      features: ['친환경 소재', '공기질 개선', '지속가능성']
    },
    {
      title: '상업공간 디자인',
      description: '매장, 사무실, 카페 인테리어',
      features: ['브랜드 아이덴티티', '고객 경험', '기능성']
    },
    {
      title: '리모델링 전문',
      description: '기존 공간의 새로운 가능성 발견',
      features: ['공간 재구성', '기능 개선', '비용 절약']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* 히어로 섹션 */}
      <section className="relative h-[50vh] md:h-[55vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">LX Z:IN</h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-blue-300">
              혁신적인 인테리어 솔루션
            </h2>
            <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
              혁신적인 건축 자재와 인테리어 솔루션을 제공하며,<br />
              지속가능한 친환경 소재를 활용한 스마트 인테리어를 구현합니다.
            </p>
            <Link
              href="/reservation?company=LX Z:IN"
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LX Z:IN 브랜드 스토리</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              기술과 디자인의 융합으로 미래지향적인 공간을 창조하며, 
              지속가능한 친환경 소재를 활용한 혁신적인 인테리어 솔루션을 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">친환경 혁신</h3>
              <p className="text-gray-600">지속가능한 소재와 기술로 환경을 생각하는 인테리어</p>
            </div>
            
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Cpu className="w-8 h-8 text-white" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">스마트 기술</h3>
              <p className="text-gray-600">IoT와 AI 기술을 활용한 지능형 공간 구현</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">혁신적 디자인</h3>
              <p className="text-gray-600">기술과 디자인의 완벽한 조화로 미래 공간 창조</p>
            </div>
          </div>
        </div>
      </section>

      {/* 서비스 소개 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LX Z:IN 서비스</h2>
            <p className="text-lg text-gray-600">혁신적인 인테리어 솔루션을 제공합니다</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="interior-space__card">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LX Z:IN 최우수 포트폴리오</h2>
            <p className="text-lg text-gray-600">혁신과 지속가능성의 완성도</p>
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
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">LX Z:IN 연락처</h2>
            <p className="text-lg text-gray-600">혁신적인 인테리어 상담을 받아보세요</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">전화 문의</h3>
              <p className="text-gray-600">02-2345-6789</p>
              <p className="text-sm text-gray-500">평일 09:00 - 18:00</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">이메일 문의</h3>
              <p className="text-gray-600">lxhausys@interior-space.com</p>
              <p className="text-sm text-gray-500">24시간 접수 가능</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">방문 상담</h3>
              <p className="text-gray-600">서울시 강남구 테헤란로 456</p>
              <p className="text-sm text-gray-500">예약 후 방문 가능</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/reservation?company=LX Z:IN"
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
          className="inline-flex items-center text-green-600 hover:text-green-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          메인으로 돌아가기
        </Link>
      </div>

      <Footer />
    </div>
  );
}