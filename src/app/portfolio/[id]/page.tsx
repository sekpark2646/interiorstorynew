'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, MapPin, Users, CreditCard } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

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

// 더미 데이터 (실제로는 API에서 가져와야 함)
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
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
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    description: '모던한 라인으로 세련되게 완성한 주방',
    hashtags: ['#25평대', '#주방시공', '#모던', '#라인', '#세련']
  }
];

export default function PortfolioDetailPage() {
  const params = useParams();
  const [portfolio, setPortfolio] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const portfolioId = params.id as string;
    const foundPortfolio = portfolioData.find(item => item.id === portfolioId);
    setPortfolio(foundPortfolio || null);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">시공사례를 찾을 수 없습니다</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  // 특별한 시공사례 (매립형 후드와 아일랜드로 고급스럽게 완성한 신혼집)
  const isSpecialCase = portfolio.id === '1';

  // 각 시공사례별 상세 컨텐츠 생성 함수
  const generatePortfolioContent = (portfolio: PortfolioItem) => {
    const content = {
      subtitle: '',
      beforeAfter: {
        before: {
          image: '',
          description: ''
        },
        after: {
          image: portfolio.image,
          description: portfolio.description
        }
      },
      drawings: {
        floorPlan: {
          image: '',
          description: ''
        },
        elevation: {
          image: '',
          description: ''
        }
      },
      constructionPoints: [
        {
          title: '',
          image: '',
          description: ''
        }
      ],
      renderings: [
        {
          title: '',
          image: ''
        }
      ],
      process: [
        {
          step: 1,
          title: '',
          description: ''
        }
      ],
      review: {
        name: '',
        date: '',
        content: ''
      }
    };

    // ID별 맞춤 컨텐츠 생성
    switch (portfolio.id) {
      case '1':
        return {
          subtitle: '신혼부부를 위한 맞춤형 주방 공간으로, 매립형 후드 시스템과 아일랜드 카운터를 통해\n실용성과 미적 감각을 완벽하게 조화시킨 모던 인테리어 프로젝트입니다.\n고급스러운 마감재와 세련된 디자인으로 일상의 요리 시간을 특별한 경험으로 만들어드립니다.',
          beforeAfter: {
            before: {
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              description: '기존 주방은 좁고 답답한 공간으로, 수납 공간이 부족하고 워크플로우가 비효율적이었습니다.'
            },
            after: {
              image: portfolio.image,
              description: '매립형 후드와 아일랜드로 고급스럽고 실용적인 주방 공간으로 완전히 변모했습니다.'
            }
          },
          drawings: {
            floorPlan: {
              image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
              description: '주방과 거실을 연결하는 오픈 플랜으로 공간의 확장감을 극대화했습니다.'
            },
            elevation: {
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
              description: '매립형 후드 시스템과 상부 수납장의 조화로운 비율을 보여주는 입면도입니다.'
            }
          },
          constructionPoints: [
            {
              title: '매립형 후드 시스템',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: '상부 수납장에 완전히 매립된 후드 시스템으로 깔끔하고 세련된 주방 공간을 구현했습니다.'
            },
            {
              title: '아일랜드 카운터',
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: '중앙에 배치된 아일랜드 카운터로 워크플로우를 최적화하고 추가적인 수납 공간을 확보했습니다.'
            },
            {
              title: '고급 마감재',
              image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: '프리미엄 쿼츠 카운터탑과 고급 목재 도어로 고급스러운 마감을 완성했습니다.'
            },
            {
              title: 'LED 조명 시스템',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: '상부 수납장 하단과 아일랜드에 설치된 LED 조명으로 작업 공간을 밝게 비춰줍니다.'
            }
          ],
          renderings: [
            {
              title: '주방 전경',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
              title: '거실 연결부',
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            }
          ],
          process: [
            {
              step: 1,
              title: '기존 철거 및 준비',
              description: '기존 주방 가구와 마감재를 철거하고 새로운 공간 구성에 맞게 벽체 작업을 진행했습니다.'
            },
            {
              step: 2,
              title: '전기 및 배관 공사',
              description: '아일랜드 카운터와 매립형 후드를 위한 전기 배선과 상하수도 배관을 설치했습니다.'
            },
            {
              step: 3,
              title: '수납장 제작 및 설치',
              description: '매립형 후드가 포함된 상부 수납장과 아일랜드 하부 수납장을 제작하여 설치했습니다.'
            },
            {
              step: 4,
              title: '카운터탑 설치',
              description: '프리미엄 쿼츠 카운터탑을 정밀하게 절단하여 아일랜드와 벽면 카운터에 설치했습니다.'
            },
            {
              step: 5,
              title: '조명 및 마감',
              description: 'LED 조명 시스템을 설치하고 최종 마감 작업을 통해 프로젝트를 완성했습니다.'
            }
          ],
          review: {
            name: '김○○님 (신혼부부)',
            date: '2024.01.15',
            content: '신혼집 주방을 어떻게 꾸밀지 고민이 많았는데, MMK의 전문적인 컨설팅 덕분에 완벽한 주방을 갖게 되었습니다. 매립형 후드로 깔끔하고, 아일랜드 카운터로 실용성까지 모두 만족스럽습니다. 특히 상부 수납장의 수납 공간이 정말 넉넉해서 주방 용품들을 모두 깔끔하게 정리할 수 있어요. 시공 과정도 투명하게 공유해주셔서 안심하고 맡길 수 있었습니다.'
          }
        };
      default:
        // 기본 컨텐츠 (다른 시공사례들)
        return {
          subtitle: `${portfolio.constructionSpace.join(', ')} 공간을 ${portfolio.style} 스타일로 완성한 인테리어 프로젝트입니다.\n고품질의 마감재와 세심한 디테일로 공간의 가치를 극대화했습니다.\n실용성과 미적 감각을 조화시킨 완벽한 인테리어 솔루션을 제공합니다.`,
          beforeAfter: {
            before: {
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
              description: `기존 ${portfolio.constructionSpace.join(', ')} 공간은 효율성이 떨어지고 현대적인 감각이 부족했습니다.`
            },
            after: {
              image: portfolio.image,
              description: `${portfolio.style} 스타일로 완전히 새롭게 변모한 ${portfolio.constructionSpace.join(', ')} 공간입니다.`
            }
          },
          drawings: {
            floorPlan: {
              image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
              description: `${portfolio.constructionSpace.join(', ')} 공간의 효율적인 배치와 워크플로우를 보여주는 평면도입니다.`
            },
            elevation: {
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
              description: '세심한 디테일과 비율을 고려한 입면도로 공간의 완성도를 보여줍니다.'
            }
          },
          constructionPoints: [
            {
              title: '공간 최적화',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: `${portfolio.constructionSpace.join(', ')} 공간의 특성을 고려한 맞춤형 설계로 효율성을 극대화했습니다.`
            },
            {
              title: '스타일 구현',
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: `${portfolio.style} 스타일의 특징을 살린 디자인으로 일관된 공간 분위기를 연출했습니다.`
            },
            {
              title: '고급 마감재',
              image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: '프리미엄 마감재를 사용하여 고급스럽고 내구성 있는 공간을 완성했습니다.'
            },
            {
              title: '조명 디자인',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
              description: '공간의 용도에 맞는 조명 계획으로 기능성과 분위기를 동시에 만족시켰습니다.'
            }
          ],
          renderings: [
            {
              title: '전경 뷰',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
              title: '상세 뷰',
              image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            }
          ],
          process: [
            {
              step: 1,
              title: '현장 분석 및 계획',
              description: '기존 공간을 분석하고 고객의 요구사항을 반영한 최적의 설계안을 수립했습니다.'
            },
            {
              step: 2,
              title: '기반 공사',
              description: '전기, 배관, 바닥 등 기반 공사를 진행하여 새로운 공간의 토대를 마련했습니다.'
            },
            {
              step: 3,
              title: '가구 제작 및 설치',
              description: '맞춤형 가구를 제작하고 정밀하게 설치하여 공간을 완성했습니다.'
            },
            {
              step: 4,
              title: '마감 작업',
              description: '벽지, 바닥재, 조명 등 마감재를 설치하여 최종 마무리를 완료했습니다.'
            },
            {
              step: 5,
              title: '최종 점검 및 인도',
              description: '모든 공정을 점검하고 고객에게 완성된 공간을 인도했습니다.'
            }
          ],
          review: {
            name: '고객님',
            date: '2024.01.15',
            content: `${portfolio.company}의 전문적인 시공으로 만족스러운 결과를 얻었습니다. ${portfolio.constructionSpace.join(', ')} 공간이 완전히 새롭게 변모했고, ${portfolio.style} 스타일의 디자인이 정말 마음에 듭니다. 시공 과정도 투명하게 공유해주셔서 안심하고 맡길 수 있었습니다.`
          }
        };
    }
  };

  const portfolioContent = portfolio ? generatePortfolioContent(portfolio) : null;

  // 브랜드명을 URL로 변환하는 함수
  const getBrandUrl = (company: string) => {
    const brandMap: { [key: string]: string } = {
      'MMK': '/brands/mmk',
      'Nexus Molteni & C': '/brands/nexus-molteni',
      'AXOR': '/brands/axor',
      'LX Z:IN': '/brands/lx-hausys',
      'LIVART': '/brands/levit'
    };
    
    return brandMap[company] || '/brands/mmk'; // 기본값은 MMK
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/" 
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              뒤로가기
            </Link>
            <h1 className="text-xl font-semibold text-gray-900">시공사례 상세</h1>
            <div></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 메인 이미지 */}
          <div className="lg:col-span-2">
            <div className="aspect-w-16 aspect-h-9 mb-6 overflow-hidden rounded-lg">
              <Image
                src={portfolio.image}
                alt={portfolio.title}
                width={800}
                height={450}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* 제목 및 설명 */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-blue-600">{portfolio.company}</span>
                <div className="flex flex-wrap gap-2">
                  {portfolio.hashtags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {portfolio.title}
              </h1>
              
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {portfolio.description}
              </p>

              {/* 서브타이틀 */}
              {portfolioContent && (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">프로젝트 하이라이트</h2>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {portfolioContent.subtitle}
                  </p>
                </div>
              )}
            </div>

            {/* 시공사례 상세 컨텐츠 */}
            {portfolioContent && (
              <div className="space-y-8">

                {/* Before & After */}
                <div className="bg-white rounded-lg p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Before & After</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Before</h3>
                      <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg">
                        <img
                          src={portfolioContent.beforeAfter.before.image}
                          alt="Before"
                          className="w-full h-64 object-cover"
                        />
                      </div>
                      <p className="text-gray-600 text-sm mt-3">
                        {portfolioContent.beforeAfter.before.description}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">After</h3>
                      <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg">
                        <img
                          src={portfolioContent.beforeAfter.after.image}
                          alt="After"
                          className="w-full h-64 object-cover"
                        />
                      </div>
                      <p className="text-gray-600 text-sm mt-3">
                        {portfolioContent.beforeAfter.after.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 도면 및 계획 */}
                <div className="bg-white rounded-lg p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">도면 및 계획</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">평면도</h3>
                      <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg bg-gray-100">
                        <img
                          src={portfolioContent.drawings.floorPlan.image}
                          alt="평면도"
                          className="w-full h-80 object-cover"
                        />
                      </div>
                      <p className="text-gray-600 text-sm mt-3">
                        {portfolioContent.drawings.floorPlan.description}
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">입면도</h3>
                      <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg bg-gray-100">
                        <img
                          src={portfolioContent.drawings.elevation.image}
                          alt="입면도"
                          className="w-full h-80 object-cover"
                        />
                      </div>
                      <p className="text-gray-600 text-sm mt-3">
                        {portfolioContent.drawings.elevation.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 주요 시공 포인트 */}
                <div className="bg-white rounded-lg p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">주요 시공 포인트</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      {portfolioContent.constructionPoints.slice(0, 2).map((point, index) => (
                        <div key={index}>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">{index + 1}. {point.title}</h3>
                          <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg mb-3">
                            <img
                              src={point.image}
                              alt={point.title}
                              className="w-full h-48 object-cover"
                            />
                          </div>
                          <p className="text-gray-600 text-sm">
                            {point.description}
                          </p>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-6">
                      {portfolioContent.constructionPoints.slice(2, 4).map((point, index) => (
                        <div key={index + 2}>
                          <h3 className="text-lg font-semibold text-gray-900 mb-3">{index + 3}. {point.title}</h3>
                          <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg mb-3">
                            <img
                              src={point.image}
                              alt={point.title}
                              className="w-full h-48 object-cover"
                            />
                          </div>
                          <p className="text-gray-600 text-sm">
                            {point.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3D 렌더링 */}
                <div className="bg-white rounded-lg p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">3D 렌더링</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {portfolioContent.renderings.map((rendering, index) => (
                      <div key={index}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">{rendering.title}</h3>
                        <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg">
                          <img
                            src={rendering.image}
                            alt={`${rendering.title} 3D`}
                            className="w-full h-64 object-cover"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 시공 과정 */}
                <div className="bg-white rounded-lg p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">시공 과정</h2>
                  <div className="space-y-6">
                    {portfolioContent.process.map((step, index) => (
                      <div key={index} className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                          {step.step}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 고객 후기 */}
                <div className="bg-white rounded-lg p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">고객 후기</h2>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                        <span className="text-blue-600 font-bold text-lg">{portfolioContent.review.name.charAt(0)}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{portfolioContent.review.name}</h3>
                        <p className="text-gray-600 text-sm">{portfolioContent.review.date}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      "{portfolioContent.review.content}"
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 사이드바 정보 */}
          <div className="space-y-6">
            {/* 기본 정보 */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">시공 정보</h2>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">주거형태</p>
                    <p className="font-medium text-gray-900">{portfolio.spaceType}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">시공공간</p>
                    <p className="font-medium text-gray-900">{portfolio.constructionSpace.join(', ')}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">면적</p>
                    <p className="font-medium text-gray-900">{Math.round(portfolio.area / 3.3)}평 ({portfolio.area}㎡)</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <CreditCard className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">예산</p>
                    <p className="font-medium text-gray-900">{portfolio.cost}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">대리점</p>
                    <p className="font-medium text-gray-900">MMK 논현점</p>
                    <p className="text-sm text-gray-500">강남구 논현동</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 상담 예약 CTA */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">시공 상담 문의</h3>
              <p className="text-gray-600 text-sm mb-4">
                이 시공사례에 관심이 있으시다면 전문가와 상담해보세요.
              </p>
              <Link
                href={`/reservation?company=${portfolio.company}&portfolio=${portfolio.id}`}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center block"
              >
                상담 예약하기
              </Link>
            </div>

            {/* 브랜드 정보 */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">브랜드 정보</h3>
              <div className="text-center">
                <h4 className="font-semibold text-gray-900 mb-2">{portfolio.company}</h4>
                <p className="text-sm text-gray-600 mb-4">
                  전문적인 인테리어 시공 서비스를 제공합니다.
                </p>
                <Link
                  href={getBrandUrl(portfolio.company)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  브랜드 상세보기 →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}