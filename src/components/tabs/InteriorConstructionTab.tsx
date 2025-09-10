'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Filter, Calendar, MapPin, Users, DollarSign } from 'lucide-react';
import Link from 'next/link';

interface PortfolioItem {
  id: string;
  title: string;
  company: string;
  spaceType: string;
  style: string;
  constructionSpace: string[];
  area: number;
  cost: string;
  duration: string;
  image: string;
  description: string;
  hashtags: string[];
}

const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    title: '매립형 후드와 아일랜드로 고급스럽게 완성한 신혼집',
    company: 'MMK',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방', '거실'],
    area: 84,
    cost: '3,500만원',
    duration: '8주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '매립형 후드와 아일랜드로 고급스럽게 완성한 신혼집',
    hashtags: ['#20평대', '#주방시공', '#모던', '#리모델링', '#신혼집']
  },
  {
    id: '2',
    title: '화이트&우드톤으로 아늑하게 완성한 아파트',
    company: 'Nexus Molteni & C',
    spaceType: '단독주택',
    style: '스칸디나비아',
    constructionSpace: ['거실', '안방'],
    area: 120,
    cost: '5,200만원',
    duration: '12주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&우드톤으로 아늑하게 완성한 아파트',
    hashtags: ['#50평대', '#내추럴', '#거실인테리어', '#스칸디나비아', '#단독주택']
  },
  {
    id: '3',
    title: '화이트&그레이톤 간접조명으로 모던한 무드로 구성한 45평',
    company: 'AXOR',
    spaceType: '아파트',
    style: '클래식',
    constructionSpace: ['거실', '주방', '현관'],
    area: 102,
    cost: '4,800만원',
    duration: '10주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&그레이톤 간접조명으로 모던한 무드로 구성한 45평',
    hashtags: ['#45평', '#모던', '#간접조명', '#화이트', '#그레이톤']
  },
  {
    id: '4',
    title: '블랙&화이트 대비로 세련되게 완성한 펜트하우스',
    company: 'MMK',
    spaceType: '펜트하우스',
    style: '럭셔리',
    constructionSpace: ['전체시공'],
    area: 200,
    cost: '12,000만원',
    duration: '16주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '블랙&화이트 대비로 세련되게 완성한 펜트하우스',
    hashtags: ['#50평대', '#펜트하우스', '#럭셔리', '#블랙', '#화이트']
  },
  {
    id: '5',
    title: '미니멀 디자인으로 공간을 넓게 느끼게 한 원룸',
    company: 'LX Z:IN',
    spaceType: '원룸',
    style: '미니멀',
    constructionSpace: ['전체시공'],
    area: 33,
    cost: '1,500만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '미니멀 디자인으로 공간을 넓게 느끼게 한 원룸',
    hashtags: ['#20평대', '#원룸', '#미니멀', '#리모델링', '#현관']
  },
  {
    id: '6',
    title: '비즈니스 무드를 살린 프리미엄 사무공간',
    company: 'LIVART',
    spaceType: '사무실',
    style: '모던',
    constructionSpace: ['전체시공'],
    area: 150,
    cost: '4,500만원',
    duration: '8주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '비즈니스 무드를 살린 프리미엄 사무공간',
    hashtags: ['#50평대', '#사무공간', '#모던', '#비즈니스', '#프리미엄']
  },
  {
    id: '7',
    title: '모듈러 시스템으로 효율적으로 구성한 주방',
    company: 'Nexus Molteni & C',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방'],
    area: 95,
    cost: '6,800만원',
    duration: '10주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '모듈러 시스템으로 효율적으로 구성한 주방',
    hashtags: ['#30평대', '#주방시공', '#모듈러', '#모던', '#리모델링']
  },
  {
    id: '8',
    title: '럭셔리한 마감재로 완성한 프리미엄 욕실',
    company: 'AXOR',
    spaceType: '펜트하우스',
    style: '럭셔리',
    constructionSpace: ['화장실'],
    area: 180,
    cost: '8,500만원',
    duration: '12주',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '럭셔리한 마감재로 완성한 프리미엄 욕실',
    hashtags: ['#50평대', '#욕실인테리어', '#럭셔리', '#프리미엄', '#우물천장']
  },
  {
    id: '9',
    title: '화이트 키친으로 깔끔하게 완성한 신축 아파트',
    company: 'MMK',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방', '거실'],
    area: 85,
    cost: '3,200만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트 키친으로 깔끔하게 완성한 신축 아파트',
    hashtags: ['#25평대', '#주방시공', '#화이트', '#모던', '#신축']
  },
  {
    id: '10',
    title: '우드톤으로 따뜻하게 완성한 거실 인테리어',
    company: 'Nexus Molteni & C',
    spaceType: '아파트',
    style: '스칸디나비아',
    constructionSpace: ['거실'],
    area: 95,
    cost: '2,800만원',
    duration: '5주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '우드톤으로 따뜻하게 완성한 거실 인테리어',
    hashtags: ['#30평대', '#거실인테리어', '#우드톤', '#스칸디나비아', '#따뜻']
  },
  {
    id: '11',
    title: '블랙&화이트 대비로 세련되게 완성한 현관',
    company: 'AXOR',
    spaceType: '아파트',
    style: '미니멀',
    constructionSpace: ['현관'],
    area: 75,
    cost: '1,500만원',
    duration: '3주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '블랙&화이트 대비로 세련되게 완성한 현관',
    hashtags: ['#20평대', '#현관인테리어', '#블랙', '#화이트', '#세련']
  },
  {
    id: '12',
    title: '럭셔리한 마감재로 완성한 프리미엄 안방',
    company: 'LX Z:IN',
    spaceType: '펜트하우스',
    style: '럭셔리',
    constructionSpace: ['안방'],
    area: 120,
    cost: '4,500만원',
    duration: '8주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '럭셔리한 마감재로 완성한 프리미엄 안방',
    hashtags: ['#40평대', '#안방인테리어', '#럭셔리', '#프리미엄', '#마감재']
  },
  {
    id: '13',
    title: '모듈러 시스템으로 효율적으로 구성한 주방',
    company: 'LIVART',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방'],
    area: 88,
    cost: '3,800만원',
    duration: '7주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '모듈러 시스템으로 효율적으로 구성한 주방',
    hashtags: ['#25평대', '#주방시공', '#모듈러', '#모던', '#효율적']
  },
  {
    id: '14',
    title: '화이트&그레이톤으로 모던하게 완성한 거실',
    company: 'MMK',
    spaceType: '아파트',
    style: '미니멀',
    constructionSpace: ['거실', '현관'],
    area: 105,
    cost: '3,500만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&그레이톤으로 모던하게 완성한 거실',
    hashtags: ['#30평대', '#거실인테리어', '#화이트', '#그레이톤', '#모던']
  },
  {
    id: '15',
    title: '우드&화이트로 아늑하게 완성한 원룸',
    company: 'Nexus Molteni & C',
    spaceType: '원룸',
    style: '스칸디나비아',
    constructionSpace: ['전체시공'],
    area: 35,
    cost: '1,800만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '우드&화이트로 아늑하게 완성한 원룸',
    hashtags: ['#20평대', '#원룸', '#우드', '#화이트', '#아늑']
  },
  {
    id: '16',
    title: '블랙&골드로 럭셔리하게 완성한 화장실',
    company: 'AXOR',
    spaceType: '펜트하우스',
    style: '럭셔리',
    constructionSpace: ['화장실'],
    area: 25,
    cost: '2,200만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '블랙&골드로 럭셔리하게 완성한 화장실',
    hashtags: ['#욕실인테리어', '#블랙', '#골드', '#럭셔리', '#프리미엄']
  },
  {
    id: '17',
    title: '화이트&우드톤으로 자연스럽게 완성한 안방',
    company: 'LX Z:IN',
    spaceType: '아파트',
    style: '내추럴',
    constructionSpace: ['안방'],
    area: 65,
    cost: '2,500만원',
    duration: '5주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&우드톤으로 자연스럽게 완성한 안방',
    hashtags: ['#20평대', '#안방인테리어', '#화이트', '#우드톤', '#내추럴']
  },
  {
    id: '18',
    title: '모던한 라인으로 세련되게 완성한 주방',
    company: 'LIVART',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방'],
    area: 78,
    cost: '3,200만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '모던한 라인으로 세련되게 완성한 주방',
    hashtags: ['#25평대', '#주방시공', '#모던', '#라인', '#세련']
  },
  {
    id: '19',
    title: '화이트&그레이로 미니멀하게 완성한 거실',
    company: 'MMK',
    spaceType: '아파트',
    style: '미니멀',
    constructionSpace: ['거실'],
    area: 92,
    cost: '2,800만원',
    duration: '5주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&그레이로 미니멀하게 완성한 거실',
    hashtags: ['#30평대', '#거실인테리어', '#화이트', '#그레이', '#미니멀']
  },
  {
    id: '20',
    title: '우드&화이트로 따뜻하게 완성한 현관',
    company: 'Nexus Molteni & C',
    spaceType: '단독주택',
    style: '스칸디나비아',
    constructionSpace: ['현관'],
    area: 45,
    cost: '1,200만원',
    duration: '3주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '우드&화이트로 따뜻하게 완성한 현관',
    hashtags: ['#현관인테리어', '#우드', '#화이트', '#따뜻', '#스칸디나비아']
  },
  {
    id: '21',
    title: '블랙&화이트 대비로 세련되게 완성한 화장실',
    company: 'AXOR',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['화장실'],
    area: 30,
    cost: '1,800만원',
    duration: '3주',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '블랙&화이트 대비로 세련되게 완성한 화장실',
    hashtags: ['#욕실인테리어', '#블랙', '#화이트', '#대비', '#세련']
  },
  {
    id: '22',
    title: '화이트&우드톤으로 아늑하게 완성한 안방',
    company: 'LX Z:IN',
    spaceType: '아파트',
    style: '내추럴',
    constructionSpace: ['안방'],
    area: 70,
    cost: '2,200만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&우드톤으로 아늑하게 완성한 안방',
    hashtags: ['#25평대', '#안방인테리어', '#화이트', '#우드톤', '#아늑']
  },
  {
    id: '23',
    title: '모듈러 시스템으로 효율적으로 구성한 주방',
    company: 'LIVART',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방'],
    area: 85,
    cost: '3,500만원',
    duration: '7주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '모듈러 시스템으로 효율적으로 구성한 주방',
    hashtags: ['#25평대', '#주방시공', '#모듈러', '#모던', '#효율적']
  },
  {
    id: '24',
    title: '화이트&그레이톤으로 모던하게 완성한 거실',
    company: 'MMK',
    spaceType: '아파트',
    style: '미니멀',
    constructionSpace: ['거실'],
    area: 98,
    cost: '3,200만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&그레이톤으로 모던하게 완성한 거실',
    hashtags: ['#30평대', '#거실인테리어', '#화이트', '#그레이톤', '#모던']
  },
  {
    id: '25',
    title: '우드&화이트로 자연스럽게 완성한 원룸',
    company: 'Nexus Molteni & C',
    spaceType: '원룸',
    style: '스칸디나비아',
    constructionSpace: ['전체시공'],
    area: 32,
    cost: '1,600만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '우드&화이트로 자연스럽게 완성한 원룸',
    hashtags: ['#20평대', '#원룸', '#우드', '#화이트', '#자연스러운']
  },
  {
    id: '26',
    title: '블랙&골드로 럭셔리하게 완성한 화장실',
    company: 'AXOR',
    spaceType: '펜트하우스',
    style: '럭셔리',
    constructionSpace: ['화장실'],
    area: 28,
    cost: '2,500만원',
    duration: '5주',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '블랙&골드로 럭셔리하게 완성한 화장실',
    hashtags: ['#욕실인테리어', '#블랙', '#골드', '#럭셔리', '#프리미엄']
  },
  {
    id: '27',
    title: '화이트&우드톤으로 따뜻하게 완성한 안방',
    company: 'LX Z:IN',
    spaceType: '아파트',
    style: '내추럴',
    constructionSpace: ['안방'],
    area: 75,
    cost: '2,800만원',
    duration: '5주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&우드톤으로 따뜻하게 완성한 안방',
    hashtags: ['#25평대', '#안방인테리어', '#화이트', '#우드톤', '#따뜻']
  },
  {
    id: '28',
    title: '모던한 라인으로 세련되게 완성한 주방',
    company: 'LIVART',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방'],
    area: 82,
    cost: '3,600만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '모던한 라인으로 세련되게 완성한 주방',
    hashtags: ['#25평대', '#주방시공', '#모던', '#라인', '#세련']
  },
  {
    id: '29',
    title: '화이트&그레이로 미니멀하게 완성한 거실',
    company: 'MMK',
    spaceType: '아파트',
    style: '미니멀',
    constructionSpace: ['거실'],
    area: 88,
    cost: '2,600만원',
    duration: '5주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&그레이로 미니멀하게 완성한 거실',
    hashtags: ['#30평대', '#거실인테리어', '#화이트', '#그레이', '#미니멀']
  },
  {
    id: '30',
    title: '우드&화이트로 아늑하게 완성한 현관',
    company: 'Nexus Molteni & C',
    spaceType: '단독주택',
    style: '스칸디나비아',
    constructionSpace: ['현관'],
    area: 50,
    cost: '1,400만원',
    duration: '3주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '우드&화이트로 아늑하게 완성한 현관',
    hashtags: ['#현관인테리어', '#우드', '#화이트', '#아늑', '#스칸디나비아']
  },
  {
    id: '31',
    title: '블랙&화이트 대비로 세련되게 완성한 화장실',
    company: 'AXOR',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['화장실'],
    area: 32,
    cost: '2,000만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '블랙&화이트 대비로 세련되게 완성한 화장실',
    hashtags: ['#욕실인테리어', '#블랙', '#화이트', '#대비', '#세련']
  },
  {
    id: '32',
    title: '화이트&우드톤으로 자연스럽게 완성한 안방',
    company: 'LX Z:IN',
    spaceType: '아파트',
    style: '내추럴',
    constructionSpace: ['안방'],
    area: 68,
    cost: '2,300만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&우드톤으로 자연스럽게 완성한 안방',
    hashtags: ['#25평대', '#안방인테리어', '#화이트', '#우드톤', '#자연스러운']
  },
  {
    id: '33',
    title: '모듈러 시스템으로 효율적으로 구성한 주방',
    company: 'LIVART',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방'],
    area: 90,
    cost: '3,800만원',
    duration: '7주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '모듈러 시스템으로 효율적으로 구성한 주방',
    hashtags: ['#30평대', '#주방시공', '#모듈러', '#모던', '#효율적']
  },
  {
    id: '34',
    title: '화이트&그레이톤으로 모던하게 완성한 거실',
    company: 'MMK',
    spaceType: '아파트',
    style: '미니멀',
    constructionSpace: ['거실'],
    area: 95,
    cost: '3,000만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&그레이톤으로 모던하게 완성한 거실',
    hashtags: ['#30평대', '#거실인테리어', '#화이트', '#그레이톤', '#모던']
  },
  {
    id: '35',
    title: '우드&화이트로 따뜻하게 완성한 원룸',
    company: 'Nexus Molteni & C',
    spaceType: '원룸',
    style: '스칸디나비아',
    constructionSpace: ['전체시공'],
    area: 38,
    cost: '1,800만원',
    duration: '4주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '우드&화이트로 따뜻하게 완성한 원룸',
    hashtags: ['#20평대', '#원룸', '#우드', '#화이트', '#따뜻']
  },
  {
    id: '36',
    title: '블랙&골드로 럭셔리하게 완성한 화장실',
    company: 'AXOR',
    spaceType: '펜트하우스',
    style: '럭셔리',
    constructionSpace: ['화장실'],
    area: 35,
    cost: '3,000만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '블랙&골드로 럭셔리하게 완성한 화장실',
    hashtags: ['#욕실인테리어', '#블랙', '#골드', '#럭셔리', '#프리미엄']
  },
  {
    id: '37',
    title: '화이트&우드톤으로 아늑하게 완성한 안방',
    company: 'LX Z:IN',
    spaceType: '아파트',
    style: '내추럴',
    constructionSpace: ['안방'],
    area: 72,
    cost: '2,500만원',
    duration: '5주',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '화이트&우드톤으로 아늑하게 완성한 안방',
    hashtags: ['#25평대', '#안방인테리어', '#화이트', '#우드톤', '#아늑']
  },
  {
    id: '38',
    title: '모던한 라인으로 세련되게 완성한 주방',
    company: 'LIVART',
    spaceType: '아파트',
    style: '모던',
    constructionSpace: ['주방'],
    area: 86,
    cost: '3,700만원',
    duration: '6주',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: '모던한 라인으로 세련되게 완성한 주방',
    hashtags: ['#25평대', '#주방시공', '#모던', '#라인', '#세련']
  }
];

const filterOptions = {
  spaceType: ['전체', '아파트', '단독주택', '펜트하우스', '원룸'],
  constructionSpace: ['전체시공', '주방', '거실', '화장실', '현관', '안방'],
    company: ['전체', 'MMK', 'Nexus Molteni & C', 'AXOR', 'LX Z:IN', 'LIVART'],
  area: ['전체', '20평 이하', '20-30평', '30-50평', '50평 이상'],
  cost: ['전체', '1,000만원 이하', '1,000-3,000만원', '3,000-5,000만원', '5,000만원 이상']
};

export default function InteriorConstructionTab() {
  const [filters, setFilters] = useState({
    spaceType: '전체',
    constructionSpace: ['전체시공'],
    company: '전체',
    area: '전체',
    cost: '전체'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [showConstructionSpaceDropdown, setShowConstructionSpaceDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowConstructionSpaceDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredPortfolio = useMemo(() => {
    return portfolioData.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSpaceType = filters.spaceType === '전체' || item.spaceType === filters.spaceType;
      const matchesConstructionSpace = filters.constructionSpace.includes('전체시공') || 
        filters.constructionSpace.some(space => item.constructionSpace.includes(space));
      const matchesCompany = filters.company === '전체' || item.company === filters.company;
      
      let matchesArea = true;
      if (filters.area !== '전체') {
        // ㎡를 평형으로 변환 (1평 = 3.3㎡)
        const pyeong = Math.round(item.area / 3.3);
        switch (filters.area) {
          case '20평 이하':
            matchesArea = pyeong <= 20;
            break;
          case '20-30평':
            matchesArea = pyeong > 20 && pyeong <= 30;
            break;
          case '30-50평':
            matchesArea = pyeong > 30 && pyeong <= 50;
            break;
          case '50평 이상':
            matchesArea = pyeong > 50;
            break;
        }
      }
      
      let matchesCost = true;
      if (filters.cost !== '전체') {
        const costValue = parseInt(item.cost.replace(/[^0-9]/g, ''));
        switch (filters.cost) {
          case '1,000만원 이하':
            matchesCost = costValue <= 1000;
            break;
          case '1,000-3,000만원':
            matchesCost = costValue > 1000 && costValue <= 3000;
            break;
          case '3,000-5,000만원':
            matchesCost = costValue > 3000 && costValue <= 5000;
            break;
          case '5,000만원 이상':
            matchesCost = costValue > 5000;
            break;
        }
      }

      return matchesSearch && matchesSpaceType && matchesConstructionSpace && matchesCompany && matchesArea && matchesCost;
    });
  }, [filters, searchTerm]);

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleConstructionSpaceChange = (space: string) => {
    setFilters(prev => {
      const currentSpaces = prev.constructionSpace;
      
      if (space === '전체시공') {
        return {
          ...prev,
          constructionSpace: ['전체시공']
        };
      }
      
      if (currentSpaces.includes(space)) {
        const newSpaces = currentSpaces.filter(s => s !== space);
        return {
          ...prev,
          constructionSpace: newSpaces.length === 0 ? ['전체시공'] : newSpaces
        };
      } else {
        const newSpaces = currentSpaces.filter(s => s !== '전체시공');
        return {
          ...prev,
          constructionSpace: [...newSpaces, space]
        };
      }
    });
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 검색 및 필터 */}
        <div className="mb-8">
          {/* 검색바 */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="시공사례 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* 필터 */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* 주거형태 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">주거형태</label>
              <select
                value={filters.spaceType}
                onChange={(e) => handleFilterChange('spaceType', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {filterOptions.spaceType.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            {/* 시공공간 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">시공공간</label>
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setShowConstructionSpaceDropdown(!showConstructionSpaceDropdown)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between"
                >
                  <span className="text-sm">
                    {filters.constructionSpace.length === 1 && filters.constructionSpace[0] === '전체시공' 
                      ? '전체시공' 
                      : `${filters.constructionSpace.length}개 선택됨`}
                  </span>
                  <svg className={`w-4 h-4 transition-transform ${showConstructionSpaceDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {showConstructionSpaceDropdown && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-48 overflow-y-auto">
                    {filterOptions.constructionSpace.map(option => (
                      <label key={option} className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.constructionSpace.includes(option)}
                          onChange={() => handleConstructionSpaceChange(option)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 브랜드 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">브랜드</label>
              <select
                value={filters.company}
                onChange={(e) => handleFilterChange('company', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {filterOptions.company.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            {/* 평형 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">평형</label>
              <select
                value={filters.area}
                onChange={(e) => handleFilterChange('area', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {filterOptions.area.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            {/* 예산 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">예산</label>
              <select
                value={filters.cost}
                onChange={(e) => handleFilterChange('cost', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {filterOptions.cost.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 결과 개수 */}
        <div className="mb-6">
          <p className="text-gray-600">
            총 <span className="font-semibold text-blue-600">{filteredPortfolio.length}</span>개의 시공사례를 찾았습니다.
          </p>
        </div>

        {/* 포트폴리오 그리드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredPortfolio.map((item) => (
                <Link key={item.id} href={`/portfolio/${item.id}`} className="interior-space__card group block">
                  <div className="aspect-w-16 aspect-h-9 mb-4 overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-600">{item.company}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                
                <div className="flex flex-wrap gap-1">
                  {item.hashtags?.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs text-gray-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                  </div>
                </Link>
              ))}
            </div>

        {filteredPortfolio.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">검색 결과가 없습니다</h3>
            <p className="text-gray-500">다른 필터 조건을 시도해보세요.</p>
          </div>
        )}
      </div>
    </div>
  );
}