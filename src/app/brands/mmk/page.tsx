import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowLeft, Phone, Mail, MapPin, Star, Award, Users, Calendar } from 'lucide-react';

export default function MMKBrandPage() {
  const portfolioItems = [
    {
      id: '1',
      title: '강남 아파트 주방 리모델링',
      area: '34평',
      style: '모던',
      cost: '8,500만원',
      duration: '12주',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '럭셔리한 모던 스타일의 34평 아파트 주방'
    },
    {
      id: '2',
      title: '서초 오피스텔 주방 인테리어',
      area: '20평',
      style: '미니멀',
      cost: '4,200만원',
      duration: '8주',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '미니멀한 감각의 20평 오피스텔 주방'
    },
    {
      id: '3',
      title: '송파 펜트하우스 주방',
      area: '50평',
      style: '럭셔리',
      cost: '1억 2천만원',
      duration: '16주',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '프리미엄 럭셔리 스타일의 50평 주방'
    },
    {
      id: '4',
      title: '청담동 빌라 주방 리모델링',
      area: '28평',
      style: '클래식',
      cost: '6,800만원',
      duration: '10주',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: '클래식한 감각의 28평 빌라 주방'
    }
  ];

  const services = [
    {
      title: '럭셔리 주거 인테리어',
      description: '펜트하우스, 아파트, 단독주택의 프리미엄 인테리어',
      features: ['고급 마감재', '맞춤형 설계', '원스톱 서비스']
    },
    {
      title: '프리미엄 사무공간',
      description: 'CEO 오피스, 컨퍼런스룸, 라운지 인테리어',
      features: ['비즈니스 이미지', '기능성 중심', '브랜드 아이덴티티']
    },
    {
      title: '호텔 & 리조트',
      description: '객실, 로비, 레스토랑 인테리어',
      features: ['고객 경험', '브랜드 일관성', '지속가능성']
    },
    {
      title: '맞춤 컨설팅',
      description: '공간 분석부터 완공까지 원스톱 서비스',
      features: ['공간 분석', '설계 컨설팅', '시공 관리']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* 히어로 섹션 */}
      <section className="relative h-[70vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-30" />
        
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white max-w-6xl mx-auto px-4">
            <h1 className="text-7xl md:text-8xl font-bold mb-6 tracking-tight">MMK</h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto font-light">
              럭셔리와 실용성을 조화시킨 독창적인 공간 디자인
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
                alt="MMK 고급 주방 인테리어"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-[60vh] lg:h-[80vh] bg-gray-900 flex items-center justify-center">
              <div className="text-center text-white px-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">MMK Philosophy</h2>
                <p className="text-lg text-gray-300 mb-4">주방을 중심으로 만드는 자유로운 구성과</p>
                <p className="text-lg text-gray-300 mb-4">기존 주방의 개념을 탈피해 공간과 하나되는 가구를 통해</p>
                <p className="text-lg text-gray-300 mb-8">소통이 가능한 본질에 가까운 사려깊은 디자인을 합니다.</p>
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
              <p className="mb-4">Excitement, joy, and love of serving someone a meal.</p>
              <p className="mb-4">I believe that conversations and communion during meals</p>
              <p className="mb-4">are more valuable than any other value.</p>
              <p className="mb-4">For us, kitchen is more than just furniture and space, It creates an opportunities to share happy times in relationships with people.</p>
              <p className="mb-4">MMK hopes that precious and valuable time will build up in our relationship</p>
              <p>It depicts a thoughtful kitchen culture.</p>
            </div>
            
            <div className="w-24 h-px bg-gray-300 mx-auto"></div>
            
            <div className="text-gray-800 text-lg leading-relaxed">
              <p className="mb-4">누군가에게 식사를 대접하는 설레임과 기쁨.</p>
              <p className="mb-4">식사하는 동안에 나누는 대화와 교감은 어떤 가치보다 소중하다고 생각합니다.</p>
              <p className="mb-4">우리에게 주방은 단순히 가구와 공간을 넘어,</p>
              <p className="mb-4">사람들과의 관계 속에 행복한 시간을 나눌 수 있는 계기를 만들어 줍니다.</p>
              <p className="mb-4">MMK는 우리의 관계 속에서 소중하고 가치있는 시간들이 쌓여가길 바라며</p>
              <p>사려깊은 키친 컬처의 모습을 그립니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MMK Portfolio */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">MMK Portfolio</h2>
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
          <p className="text-xl text-gray-300 mb-12">MMK와 함께 꿈의 주방을 만들어보세요</p>
          <Link
            href="/reservation?company=MMK"
            className="interior-space__btn--primary text-xl px-12 py-6 inline-block font-semibold"
          >
            시공상담 신청하기
          </Link>
        </div>
      </section>
    </div>
  );
}