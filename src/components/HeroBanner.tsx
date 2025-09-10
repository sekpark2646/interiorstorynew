'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BannerSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  brand: string;
}

const bannerSlides: BannerSlide[] = [
  {
    id: 'mmk',
    title: 'MMK',
    subtitle: '럭셔리 인테리어',
    description: '1995년 설립된 프리미엄 인테리어 전문 기업으로, 럭셔리와 실용성을 조화시킨 독창적인 공간 디자인을 추구합니다.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    link: '/brands/mmk',
    brand: 'MMK'
  },
  {
    id: 'nexus-molteni',
    title: 'Nexus Molteni & C',
    subtitle: 'Modular Kitchen Design',
    description: 'Modular, fitted kitchens with an island—or peninsula that fit the style of every home.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    link: '/brands/nexus-molteni',
    brand: 'Nexus Molteni & C'
  },
  {
    id: 'axor',
    title: 'AXOR',
    subtitle: '디자이너 욕실 브랜드',
    description: 'AXOR는 1993년 독일에서 시작되어 Avantgarde(아방가르드)-Personalisation(개인화)-Perfection(완벽함)을 핵심 가치로 발전한 디자이너 욕실 브랜드입니다.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    link: '/brands/axor',
    brand: 'AXOR'
  },
  {
    id: 'lx-hausys',
    title: 'LX Z:IN',
    subtitle: '혁신적인 인테리어 솔루션',
    description: '혁신적인 건축 자재와 인테리어 솔루션을 제공하며, 지속가능한 친환경 소재를 활용한 스마트 인테리어를 구현합니다.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    link: '/brands/lx-hausys',
    brand: 'LX Z:IN'
  },
  {
    id: 'levit',
    title: 'LIVART',
    subtitle: '상업 공간 인테리어',
    description: '다양한 상업 공간의 브랜드 아이덴티티를 구현하며, 고객의 비즈니스 성공을 위한 공간 솔루션을 제공합니다.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    link: '/brands/levit',
    brand: 'LIVART'
  }
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  };

  return (
    <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
      {/* 슬라이드 컨테이너 */}
      <div className="relative h-full overflow-hidden">
        <div 
          className="flex h-full transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {bannerSlides.map((slide, index) => (
            <div
              key={slide.id}
              className="w-full h-full flex-shrink-0 relative"
            >
              {/* 배경 이미지 */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              
              {/* 오버레이 */}
              <div className="absolute inset-0 bg-black bg-opacity-40" />
              
              {/* 콘텐츠 */}
              <Link href={slide.link} className="relative h-full flex items-center justify-center cursor-pointer">
                <div className="text-center text-white max-w-4xl mx-auto px-4">
                  <div className="fade-in">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
                      {slide.description}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* 네비게이션 버튼 */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        aria-label="이전 슬라이드"
      >
        <ChevronLeft size={24} />
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
        aria-label="다음 슬라이드"
      >
        <ChevronRight size={24} />
      </button>

      {/* 인디케이터 */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {bannerSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentSlide
                ? 'bg-white'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={`슬라이드 ${index + 1}로 이동`}
          />
        ))}
      </div>
    </section>
  );
}