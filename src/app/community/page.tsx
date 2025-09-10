'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'

// 게시글 타입 정의
interface Post {
  id: string
  title: string
  content: string
  author: string
  category: 'showcase' | 'qa' | 'case'
  isSecret: boolean
  createdAt: string
  viewCount: number
  commentCount: number
  likeCount: number
  tags: string[]
  images: string[]
}

// 커뮤니티 라운지 게시글 타입 정의
interface LoungePost {
  id: string
  title: string
  content: string
  author: string
  createdAt: string
  likeCount: number
  commentCount: number
  comments: LoungeComment[]
  thumbnailImage?: string
  category: 'free' | 'knowhow' | 'product'
}

// 커뮤니티 라운지 댓글 타입 정의
interface LoungeComment {
  id: string
  content: string
  author: string
  createdAt: string
}

// 더미 데이터
const dummyPosts: Post[] = [
  {
    id: '1',
    title: '모던 리빙룸 변신 - 우아한 미니멀리즘',
    content: '모던 미니멀리즘에 중점을 둔 리빙룸 리모델링을 완료했습니다. 따뜻한 나무 톤과 깔끔한 흰색의 조합이 세련되면서도 환영받는 분위기를 만들어냅니다.',
    author: '인테리어러버',
    category: 'showcase',
    isSecret: false,
    createdAt: '2024-01-15',
    viewCount: 1247,
    commentCount: 23,
    likeCount: 89,
    tags: ['리빙룸', '모던', '미니멀리즘', '리모델링'],
    images: [
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop'
    ]
  },
  {
    id: '2',
    title: '작은 원룸 아파트 - 공간 최적화 팁 필요',
    content: '15평 원룸에서 생활하고 있는데 공간을 더 크게 보이게 하는 방법을 찾고 있습니다. 특히 거실과 침실 공간을 분리하는 것에 관심이 많습니다.',
    author: '원룸러버',
    category: 'qa',
    isSecret: false,
    createdAt: '2024-01-14',
    viewCount: 892,
    commentCount: 15,
    likeCount: 12,
    tags: ['원룸', '공간 최적화', '분리'],
    images: [
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop'
    ]
  },
  {
    id: '3',
    title: '카페 스타일 주방 인테리어 - 시공 사례 연구',
    content: '고객을 위한 카페 스타일 주방 시공 사례를 공유합니다. 오픈 컨셉 주방은 공간 효율성을 극대화하면서도 우아한 인테리어 액센트를 유지합니다.',
    author: '프리미엄인테리어',
    category: 'case',
    isSecret: false,
    createdAt: '2024-01-13',
    viewCount: 2156,
    commentCount: 31,
    likeCount: 156,
    tags: ['주방', '카페 스타일', '오픈 컨셉', '사례 연구'],
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop'
    ]
  },
  {
    id: '4',
    title: '신축 아파트 32평 리빙룸 인테리어 컨설팅 부탁드립니다',
    content: '신축 아파트 입주를 앞두고 있는데, 리빙룸 인테리어에 대해 전문가의 조언을 구하고 싶습니다. 현재 도면을 첨부했고, 원하는 스타일과 예산도 함께 공유드립니다.',
    author: '인테리어초보',
    category: 'qa',
    isSecret: false,
    createdAt: '2024-01-12',
    viewCount: 892,
    commentCount: 7,
    likeCount: 45,
    tags: ['리빙룸', '신축아파트', '컨설팅', '32평', '모던'],
    images: [
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop'
    ]
  },
  {
    id: '5',
    title: '럭셔리 마스터 베드룸 - 스칸디나비안 디자인',
    content: '프리미엄 소재와 세련된 조명을 활용한 스칸디나비안 디자인 원칙을 적용한 마스터 베드룸입니다. 결과물은 휴식을 위한 고요한 성소입니다.',
    author: '디자인애호가',
    category: 'showcase',
    isSecret: false,
    createdAt: '2024-01-11',
    viewCount: 1893,
    commentCount: 28,
    likeCount: 134,
    tags: ['마스터 베드룸', '스칸디나비안', '럭셔리', '조명'],
    images: [
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop'
    ]
  },
  {
    id: '6',
    title: '욕실 리모델링 - 모던 스파 경험',
    content: '욕실을 모던한 스파와 같은 휴식처로 변신시켰습니다. 천연 돌 타일을 사용하고 스마트홈 기능을 통합하여 최고의 편안함을 제공합니다.',
    author: '스파디자이너',
    category: 'case',
    isSecret: false,
    createdAt: '2024-01-10',
    viewCount: 1678,
    commentCount: 19,
    likeCount: 98,
    tags: ['욕실', '스파', '모던', '스마트홈'],
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&h=900&fit=crop',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1200&h=900&fit=crop'
    ]
  }
]

// 커뮤니티 라운지 더미 데이터
const dummyLoungePosts: LoungePost[] = [
  // 자유게시판
  {
    id: 'l1',
    title: '새로 산 식물이 너무 예뻐요!',
    content: '오늘 새로 산 식물이 너무 예뻐요! 거실에 놓으니까 공기가 맑아진 것 같아요 🌱 몬스테라를 키우고 있는데 키우기 쉬워서 추천해요. 물주는 것도 일주일에 한 번 정도면 충분하고, 햇빛만 잘 쬐어주면 잘 자라요.',
    author: '식물러버',
    createdAt: '2024-01-15 14:30',
    likeCount: 12,
    commentCount: 3,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c1',
        content: '어떤 식물인가요? 저도 하나 사고 싶어요!',
        author: '인테리어초보',
        createdAt: '2024-01-15 15:20'
      },
      {
        id: 'c2',
        content: '몬스테라에요! 키우기 쉬워서 추천해요',
        author: '식물러버',
        createdAt: '2024-01-15 15:45'
      }
    ]
  },
  {
    id: 'l2',
    title: '이케아 책장 조립 완료!',
    content: '주말에 이케아에서 산 책장 조립 완료! 생각보다 어려웠지만 뿌듯해요 📚 조립 과정에서 몇 번 실수했지만 결국 완성했어요. 책들이 정리되니까 방이 훨씬 깔끔해 보이네요.',
    author: 'DIY마스터',
    createdAt: '2024-01-14 20:15',
    likeCount: 8,
    commentCount: 2,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop&q=80',
    comments: [
      {
        id: 'c3',
        content: '조립 과정 사진도 올려주세요!',
        author: '책벌레',
        createdAt: '2024-01-14 21:00'
      }
    ]
  },
  {
    id: 'l3',
    title: '오늘의 인테리어 소식 공유',
    content: '최근에 본 인테리어 전시회가 정말 인상적이었어요! 새로운 트렌드들이 많이 나오고 있더라고요. 특히 자연 친화적인 소재들이 많이 보였어요.',
    author: '인테리어매니아',
    createdAt: '2024-01-13 16:45',
    likeCount: 15,
    commentCount: 7,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c4',
        content: '어디서 열렸나요? 저도 가보고 싶어요!',
        author: '인테리어러버',
        createdAt: '2024-01-13 17:20'
      }
    ]
  },
  // 인테리어 노하우
  {
    id: 'l4',
    title: '작은 공간을 넓어 보이게 하는 5가지 팁',
    content: '원룸이나 작은 공간을 넓어 보이게 하는 노하우를 공유해요! 1) 거울 활용하기 2) 수직 공간 활용 3) 투명 소재 사용 4) 밝은 색상 선택 5) 불필요한 물건 정리하기. 이 방법들로 공간이 훨씬 넓어 보여요!',
    author: '공간디자이너',
    createdAt: '2024-01-12 11:20',
    likeCount: 24,
    commentCount: 8,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea8?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c5',
        content: '정말 유용한 팁들이네요! 바로 적용해볼게요',
        author: '원룸러버',
        createdAt: '2024-01-12 12:00'
      }
    ]
  },
  {
    id: 'l5',
    title: '조명 배치로 분위기 바꾸는 방법',
    content: '조명만 잘 배치해도 공간 분위기가 완전히 달라져요! 직접 조명은 작업용, 간접 조명은 분위기용으로 활용하세요. 특히 LED 스트립을 천장 가장자리에 붙이면 공간이 더 넓어 보여요.',
    author: '조명전문가',
    createdAt: '2024-01-11 19:30',
    likeCount: 18,
    commentCount: 6,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c6',
        content: 'LED 스트립 추천 브랜드 있나요?',
        author: '조명매니아',
        createdAt: '2024-01-11 20:15'
      }
    ]
  },
  {
    id: 'l6',
    title: '색상 조합으로 공간 감성 만들기',
    content: '색상 조합이 공간의 감성을 결정해요! 차분한 톤은 편안함을, 밝은 톤은 활기참을 줍니다. 베이스 색상 70%, 포인트 색상 20%, 액센트 색상 10% 비율로 조합하면 조화로워요.',
    author: '컬러디자이너',
    createdAt: '2024-01-10 14:20',
    likeCount: 21,
    commentCount: 9,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c7',
        content: '색상 조합이 정말 중요하네요!',
        author: '인테리어초보',
        createdAt: '2024-01-10 15:30'
      }
    ]
  },
  // 제품 추천
  {
    id: 'l7',
    title: '이케아 BEST 5 가구 추천',
    content: '이케아에서 꼭 사야 할 가구 5가지를 추천해요! 1) 빌리 책장 - 가성비 최고 2) 헤네스 수납장 - 실용적 3) 린몬 테이블 - 깔끔한 디자인 4) 말름 침대 - 심플하고 튼튼 5) 포플러 의자 - 편안함. 모두 합리적인 가격에 좋은 품질이에요!',
    author: '가구리뷰어',
    createdAt: '2024-01-09 16:45',
    likeCount: 32,
    commentCount: 12,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c8',
        content: '빌리 책장 정말 좋아요! 저도 사용 중이에요',
        author: '책벌레',
        createdAt: '2024-01-09 17:20'
      }
    ]
  },
  {
    id: 'l8',
    title: '무지 텍스타일 추천 - 쿠션커버, 커튼',
    content: '무지 텍스타일로 인테리어 포인트를 만들어보세요! 쿠션커버는 계절마다 바꿔주면 신선함을 주고, 커튼은 공간의 분위기를 완전히 바꿔줘요. 특히 베이지, 그레이 톤이 어떤 공간에도 잘 어울려요.',
    author: '텍스타일러버',
    createdAt: '2024-01-08 13:30',
    likeCount: 16,
    commentCount: 5,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c9',
        content: '어디서 구매하시나요? 추천 쇼핑몰 있나요?',
        author: '인테리어러버',
        createdAt: '2024-01-08 14:15'
      }
    ]
  },
  {
    id: 'l9',
    title: '홈카페 필수템 추천',
    content: '집에서 카페 같은 분위기를 만들고 싶다면 이 제품들을 추천해요! 1) 에스프레소 머신 - 네스프레소 인스피라 2) 우유 거품기 - 핸드프로더 3) 원두 그라인더 - 바리스타급 4) 텀블러 - 스타벅스 컬렉션. 이 정도면 홈카페 완성!',
    author: '홈카페매니아',
    createdAt: '2024-01-07 10:20',
    likeCount: 28,
    commentCount: 11,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c10',
        content: '홈카페 만들고 싶어요! 예산은 얼마나 들까요?',
        author: '카페러버',
        createdAt: '2024-01-07 11:00'
      }
    ]
  },
  // 자유게시판 추가 게시글 5개
  {
    id: 'l10',
    title: '오늘 날씨가 너무 좋아서 창가에 앉아있어요',
    content: '오늘 날씨가 정말 좋네요! 창가에 앉아서 커피 마시며 책 읽고 있어요. 이런 날에는 집이 더욱 좋아 보여요. 여러분도 좋은 하루 보내세요! ☀️',
    author: '햇살러버',
    createdAt: '2024-01-06 15:30',
    likeCount: 9,
    commentCount: 4,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c11',
        content: '저도 창가에서 책 읽고 싶어요!',
        author: '독서러버',
        createdAt: '2024-01-06 16:00'
      }
    ]
  },
  {
    id: 'l11',
    title: '새로운 쿠션 커버로 거실 분위기 바꿨어요',
    content: '거실 쿠션 커버를 새로 바꿨는데 분위기가 완전히 달라졌어요! 기존에는 무채색이었는데 이번에는 따뜻한 오렌지 톤으로 바꿔봤어요. 훨씬 따뜻하고 활기찬 느낌이에요!',
    author: '인테리어러버',
    createdAt: '2024-01-05 20:15',
    likeCount: 14,
    commentCount: 6,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c12',
        content: '오렌지 톤 정말 예쁘네요! 어디서 구매하셨나요?',
        author: '컬러매니아',
        createdAt: '2024-01-05 21:00'
      }
    ]
  },
  {
    id: 'l12',
    title: '주말에 친구들과 홈파티 했어요!',
    content: '주말에 친구들을 집에 초대해서 홈파티를 했어요! 간단한 음식과 음료로 즐거운 시간을 보냈어요. 집에서 파티하는 것도 정말 재미있네요. 다음에는 더 많은 사람들을 초대해보고 싶어요!',
    author: '파티러버',
    createdAt: '2024-01-04 18:45',
    likeCount: 11,
    commentCount: 3,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c13',
        content: '홈파티 정말 재미있을 것 같아요!',
        author: '소셜러버',
        createdAt: '2024-01-04 19:20'
      }
    ]
  },
  {
    id: 'l13',
    title: '새로 산 화분이 너무 예뻐요',
    content: '화원에서 새로 산 화분이 정말 예뻐요! 세라믹으로 만들어진 화분인데 색깔도 예쁘고 질감도 좋아요. 이제 어떤 식물을 심을지 고민 중이에요. 추천해주세요!',
    author: '화분러버',
    createdAt: '2024-01-03 14:20',
    likeCount: 7,
    commentCount: 5,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c14',
        content: '몬스테라나 고무나무 추천해요!',
        author: '식물전문가',
        createdAt: '2024-01-03 15:00'
      }
    ]
  },
  {
    id: 'l14',
    title: '오늘은 집 청소의 날!',
    content: '오늘은 집 전체를 깨끗하게 청소했어요! 평소에 미뤄뒀던 곳들까지 모두 정리하니까 기분이 정말 좋아요. 깨끗한 집에서 생활하는 게 이렇게 기분 좋은 일인지 몰랐어요!',
    author: '청소러버',
    createdAt: '2024-01-02 16:30',
    likeCount: 13,
    commentCount: 7,
    category: 'free',
    thumbnailImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c15',
        content: '청소 후 기분이 정말 좋죠!',
        author: '정리정돈러버',
        createdAt: '2024-01-02 17:15'
      }
    ]
  },
  // 인테리어 노하우 추가 게시글 5개
  {
    id: 'l15',
    title: '벽지 선택할 때 주의사항',
    content: '벽지 선택할 때 고려해야 할 점들을 알려드려요! 1) 방의 용도에 맞는 소재 선택 2) 조명과의 조화 3) 가구와의 색상 조합 4) 유지보수 용이성 5) 예산 고려. 이 요소들을 고려하면 실패하지 않아요!',
    author: '벽지전문가',
    createdAt: '2024-01-01 11:45',
    likeCount: 19,
    commentCount: 8,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c16',
        content: '벽지 선택이 정말 어려웠는데 도움됐어요!',
        author: '인테리어초보',
        createdAt: '2024-01-01 12:30'
      }
    ]
  },
  {
    id: 'l16',
    title: '바닥재 종류별 특징과 장단점',
    content: '바닥재 종류별 특징을 정리해드려요! 1) 마루 - 자연스러운 느낌, 관리 어려움 2) 타일 - 내구성 좋음, 차가운 느낌 3) 비닐 - 경제적, 다양한 디자인 4) 카펫 - 따뜻함, 청소 어려움. 용도에 맞게 선택하세요!',
    author: '바닥재전문가',
    createdAt: '2023-12-31 09:20',
    likeCount: 22,
    commentCount: 10,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c17',
        content: '어떤 바닥재가 가장 실용적일까요?',
        author: '실용주의자',
        createdAt: '2023-12-31 10:00'
      }
    ]
  },
  {
    id: 'l17',
    title: '수납 공간 활용 노하우',
    content: '제한된 공간에서 수납을 극대화하는 방법을 알려드려요! 1) 수직 공간 활용 - 높은 선반 설치 2) 다기능 가구 사용 - 침대 밑 수납 3) 투명 수납함 - 내용물 확인 용이 4) 라벨링 - 찾기 쉬운 정리 5) 정기적 정리 - 불필요한 물건 제거',
    author: '수납전문가',
    createdAt: '2023-12-30 15:10',
    likeCount: 26,
    commentCount: 12,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea8?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c18',
        content: '수납 정말 어려운데 도움됐어요!',
        author: '정리고수',
        createdAt: '2023-12-30 16:00'
      }
    ]
  },
  {
    id: 'l18',
    title: '인테리어 스타일별 특징',
    content: '인기 있는 인테리어 스타일들을 소개해드려요! 1) 모던 - 깔끔하고 미니멀 2) 스칸디나비안 - 자연스럽고 따뜻함 3) 인더스트리얼 - 거친 질감과 노출된 구조 4) 빈티지 - 클래식하고 세련됨 5) 보헤미안 - 자유롭고 개성적',
    author: '스타일전문가',
    createdAt: '2023-12-29 13:25',
    likeCount: 17,
    commentCount: 9,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c19',
        content: '어떤 스타일이 가장 인기 있나요?',
        author: '트렌드러버',
        createdAt: '2023-12-29 14:10'
      }
    ]
  },
  {
    id: 'l19',
    title: '홈오피스 인테리어 팁',
    content: '재택근무를 위한 홈오피스 인테리어 팁을 공유해요! 1) 자연광 활용 - 창가에 책상 배치 2) 조명 설치 - 눈의 피로 줄이기 3) 수납 공간 - 문서 정리 용이 4) 편안한 의자 - 장시간 작업 고려 5) 방음 처리 - 집중력 향상',
    author: '홈오피스전문가',
    createdAt: '2023-12-28 10:40',
    likeCount: 20,
    commentCount: 11,
    category: 'knowhow',
    thumbnailImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c20',
        content: '홈오피스 만들고 싶어요! 예산은 얼마나 들까요?',
        author: '재택러버',
        createdAt: '2023-12-28 11:30'
      }
    ]
  },
  // 제품 추천 추가 게시글 5개
  {
    id: 'l20',
    title: '무지 텍스타일 BEST 10',
    content: '무지 텍스타일로 인테리어를 완성해보세요! 1) 베이지 쿠션커버 - 어떤 공간에도 어울림 2) 그레이 커튼 - 세련된 분위기 3) 화이트 테이블보 - 깔끔한 느낌 4) 네이비 러그 - 포인트 효과 5) 블랙 스로우 - 모던한 감각',
    author: '텍스타일전문가',
    createdAt: '2023-12-27 16:15',
    likeCount: 24,
    commentCount: 13,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c21',
        content: '무지 텍스타일이 정말 실용적이에요!',
        author: '미니멀러버',
        createdAt: '2023-12-27 17:00'
      }
    ]
  },
  {
    id: 'l21',
    title: '조명 제품 추천 - 분위기 UP',
    content: '공간 분위기를 바꿔주는 조명 제품들을 추천해요! 1) LED 스트립 - 간접 조명 효과 2) 플로어 램프 - 공간 포인트 3) 테이블 램프 - 작업용 조명 4) 펜던트 라이트 - 식탁 조명 5) 스탠드 라이트 - 독서용 조명',
    author: '조명전문가',
    createdAt: '2023-12-26 14:30',
    likeCount: 18,
    commentCount: 7,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c22',
        content: 'LED 스트립 어디서 구매하시나요?',
        author: '조명매니아',
        createdAt: '2023-12-26 15:15'
      }
    ]
  },
  {
    id: 'l22',
    title: '가성비 가구 브랜드 추천',
    content: '가성비 좋은 가구 브랜드들을 추천해요! 1) 이케아 - 다양한 디자인, 합리적 가격 2) 한샘 - 한국형 가구, 실용적 3) 현대LIVART - 모던 디자인 4) 포더스 - 클래식 스타일 5) 오늘의집 - 온라인 쇼핑몰, 다양한 선택',
    author: '가구전문가',
    createdAt: '2023-12-25 12:20',
    likeCount: 31,
    commentCount: 15,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c23',
        content: '이케아 가구 정말 가성비 좋아요!',
        author: '가구러버',
        createdAt: '2023-12-25 13:00'
      }
    ]
  },
  {
    id: 'l23',
    title: '홈데코 소품 추천',
    content: '집을 예쁘게 꾸며주는 홈데코 소품들을 추천해요! 1) 촛대 - 로맨틱한 분위기 2) 화분 - 자연스러운 느낌 3) 거울 - 공간 확장 효과 4) 쿠션 - 편안함과 포인트 5) 조명 - 분위기 연출',
    author: '데코전문가',
    createdAt: '2023-12-24 18:45',
    likeCount: 15,
    commentCount: 8,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c24',
        content: '홈데코 소품으로 분위기가 완전히 바뀌네요!',
        author: '데코러버',
        createdAt: '2023-12-24 19:30'
      }
    ]
  },
  {
    id: 'l24',
    title: '주방용품 추천 - 요리 고수되기',
    content: '요리 실력을 향상시켜주는 주방용품들을 추천해요! 1) 좋은 칼 - 요리의 기본 2) 조리도구 세트 - 다양한 요리에 활용 3) 믹싱볼 - 베이킹 필수 4) 냄비 세트 - 다양한 요리 가능 5) 전자레인지 - 편리한 조리',
    author: '요리전문가',
    createdAt: '2023-12-23 11:10',
    likeCount: 27,
    commentCount: 14,
    category: 'product',
    thumbnailImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
    comments: [
      {
        id: 'c25',
        content: '주방용품으로 요리 실력이 정말 향상되나요?',
        author: '요리초보',
        createdAt: '2023-12-23 12:00'
      }
    ]
  }
]

const categoryLabels = {
  showcase: '내 공간 자랑',
  qa: '전문가 Q&A',
  case: '프리미엄 공간 소개'
}

const categoryColors = {
  showcase: 'interior-badge-warm',
  qa: 'interior-badge-primary',
  case: 'interior-badge-secondary'
}

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<'mygrounds' | 'lounge'>('mygrounds')
  const [posts, setPosts] = useState<Post[]>(dummyPosts)
  const [loungePosts, setLoungePosts] = useState<LoungePost[]>(dummyLoungePosts)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'view'>('latest')
  const [newLoungePost, setNewLoungePost] = useState('')
  const [newLoungeTitle, setNewLoungeTitle] = useState('')
  const [newLoungeComment, setNewLoungeComment] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [selectedLoungePost, setSelectedLoungePost] = useState<LoungePost | null>(null)
  const [activeLoungeTab, setActiveLoungeTab] = useState<'free' | 'knowhow' | 'product'>('free')
  const [showWriteModal, setShowWriteModal] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [selectedThumbnail, setSelectedThumbnail] = useState<string>('')

  // URL 파라미터에서 새 게시글 정보 확인
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const newPostData = urlParams.get('newPost')
    
    if (newPostData) {
      try {
        const newPost = JSON.parse(decodeURIComponent(newPostData))
        setPosts(prev => [newPost, ...prev])
        
        // URL에서 파라미터 제거
        const newUrl = window.location.pathname
        window.history.replaceState({}, '', newUrl)
    } catch (error) {
        console.error('새 게시글 파싱 오류:', error)
      }
    }
  }, [])

  // 카테고리별 게시글 필터링
  const filteredPosts = posts.filter(post => {
    const categoryMatch = selectedCategory === 'all' || post.category === selectedCategory
    const searchMatch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return categoryMatch && searchMatch
  })

  // 정렬
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'latest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'popular':
        return b.likeCount - a.likeCount
      case 'view':
        return b.viewCount - a.viewCount
      default:
        return 0
    }
  })

  // 커뮤니티 라운지 게시글 작성
  const handleLoungePostSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newLoungeTitle.trim() || !newLoungePost.trim()) return

    const newPost: LoungePost = {
      id: Date.now().toString(),
      title: newLoungeTitle,
      content: newLoungePost,
      author: '현재사용자',
      createdAt: new Date().toLocaleString('ko-KR'),
      likeCount: 0,
      commentCount: 0,
      comments: [],
      thumbnailImage: selectedThumbnail || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea8?w=400&h=300&fit=crop',
      category: activeLoungeTab
    }

    setLoungePosts(prev => [newPost, ...prev])
    setNewLoungeTitle('')
    setNewLoungePost('')
    setUploadedImages([])
    setSelectedThumbnail('')
    setShowWriteModal(false)
  }

  // 커뮤니티 라운지 댓글 작성
  const handleLoungeCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault()
    if (!newLoungeComment.trim()) return

    const newComment: LoungeComment = {
      id: Date.now().toString(),
      content: newLoungeComment,
      author: '현재사용자',
      createdAt: new Date().toLocaleString('ko-KR')
    }

    setLoungePosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            comments: [...post.comments, newComment],
            commentCount: post.commentCount + 1
          }
        : post
    ))

    // 선택된 게시글도 업데이트
    if (selectedLoungePost && selectedLoungePost.id === postId) {
      setSelectedLoungePost(prev => prev ? {
        ...prev,
        comments: [...prev.comments, newComment],
        commentCount: prev.commentCount + 1
      } : null)
    }

    setNewLoungeComment('')
    setReplyingTo(null)
  }

  // 커뮤니티 라운지 좋아요
  const handleLoungeLike = (postId: string) => {
    setLoungePosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, likeCount: post.likeCount + 1 }
        : post
    ))

    // 선택된 게시글도 업데이트
    if (selectedLoungePost && selectedLoungePost.id === postId) {
      setSelectedLoungePost(prev => prev ? {
        ...prev,
        likeCount: prev.likeCount + 1
      } : null)
    }
  }

  // 이미지 업로드 핸들러
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const newImages: string[] = []
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      if (file.size > 5 * 1024 * 1024) { // 5MB 제한
        alert('파일 크기는 5MB 이하여야 합니다.')
        continue
      }

      try {
        const formData = new FormData()
        formData.append('image', file)

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        })

        if (response.ok) {
          const data = await response.json()
          console.log('업로드 성공:', data) // 디버깅용
          if (data.url) {
            newImages.push(data.url)
          } else {
            console.error('응답에 URL이 없습니다:', data)
          }
        } else {
          const errorData = await response.json()
          console.error('이미지 업로드 실패:', errorData)
          alert(`이미지 업로드 실패: ${errorData.error || '알 수 없는 오류'}`)
        }
      } catch (error) {
        console.error('이미지 업로드 오류:', error)
        alert('이미지 업로드 중 오류가 발생했습니다.')
      }
    }

    if (newImages.length > 0) {
      setUploadedImages(prev => [...prev, ...newImages])
      // 첫 번째 이미지를 기본 썸네일로 설정
      if (!selectedThumbnail && newImages.length > 0) {
        setSelectedThumbnail(newImages[0])
      }
    }

    // 파일 입력 초기화
    e.target.value = ''
  }

  // 이미지 삭제 핸들러
  const handleImageRemove = (imageUrl: string) => {
    setUploadedImages(prev => prev.filter(img => img !== imageUrl))
    if (selectedThumbnail === imageUrl) {
      setSelectedThumbnail(uploadedImages.length > 1 ? uploadedImages[0] : '')
    }
  }

    return (
    <div className="min-h-screen bg-interior-50 dark:bg-interior-950">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-interior-900 to-black text-white py-8 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16 text-interior-100 mr-3 md:mr-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-display font-bold">
                Living Grounds
              </h1>
          </div>
            <p className="text-sm md:text-lg lg:text-xl text-interior-100 max-w-2xl mx-auto leading-relaxed px-4">
              소통과 영감, 그리고 취향이 만나는 라이프 스타일 네트워크
            </p>
        </div>
      </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Navigation - 컴팩트하고 임팩트 있게 */}
          <div className="flex justify-center mb-8 md:mb-12 px-4">
            <div className="flex space-x-2 bg-gradient-to-r from-interior-100 to-interior-200 dark:from-interior-800 dark:to-interior-900 p-1.5 rounded-2xl shadow-xl border border-interior-200 dark:border-interior-700 max-w-lg">
              <button
                onClick={() => setActiveTab('mygrounds')}
                className={`px-6 py-3 text-base font-bold rounded-xl transition-all duration-300 transform ${
                  activeTab === 'mygrounds'
                    ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-lg scale-105'
                    : 'text-interior-700 dark:text-interior-300 hover:bg-white dark:hover:bg-interior-700 hover:shadow-md hover:scale-102'
                }`}
              >
                <span className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                  </svg>
                  <span>My Grounds</span>
                </span>
              </button>
              <button
                onClick={() => setActiveTab('lounge')}
                className={`px-6 py-3 text-base font-bold rounded-xl transition-all duration-300 transform ${
                  activeTab === 'lounge'
                    ? 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-lg scale-105'
                    : 'text-interior-700 dark:text-interior-300 hover:bg-white dark:hover:bg-interior-700 hover:shadow-md hover:scale-102'
                }`}
              >
                <span className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <span>커뮤니티 라운지</span>
                </span>
              </button>
            </div>
          </div>

          {/* My Grounds Tab */}
          {activeTab === 'mygrounds' && (
            <>
              {/* Filter and Search - 모바일 최적화 */}
              <div className="interior-card p-4 md:p-6 mb-6 md:mb-8">
                <div className="flex flex-col gap-4 md:gap-6">
                  {/* Category Filter */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`interior-badge text-xs md:text-sm px-3 py-2 ${selectedCategory === 'all' ? 'interior-badge-primary' : 'interior-badge-secondary'} cursor-pointer hover:scale-105 transition-transform`}
                    >
                      전체
                    </button>
                    {Object.entries(categoryLabels).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => setSelectedCategory(key)}
                        className={`interior-badge text-xs md:text-sm px-3 py-2 ${selectedCategory === key ? 'interior-badge-primary' : 'interior-badge-secondary'} cursor-pointer hover:scale-105 transition-transform`}
                      >
                        {label}
                      </button>
                    ))}
        </div>

                  {/* Search and Write Button Row */}
                  <div className="flex flex-col sm:flex-row gap-3 items-center">
                    {/* Search */}
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        placeholder="제목, 내용, 태그로 검색..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="interior-input w-full text-xs px-3 py-2"
                      />
                    </div>

                    {/* Write Button */}
                    <Link href="/community/write" className="interior-button-primary whitespace-nowrap text-xs px-4 py-2">
                      게시글 작성
                    </Link>
                  </div>
                </div>
              </div>

              {/* Post List - 모바일 최적화 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
             {sortedPosts.length > 0 ? (
               sortedPosts.map((post) => (
                 <article key={post.id} className="interior-card p-4 md:p-6 hover:shadow-xl transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-3 md:mb-4">
                    <div className="flex items-center space-x-2 md:space-x-3">
                      <span className={`interior-badge text-xs md:text-sm px-2 py-1 md:px-3 md:py-2 ${categoryColors[post.category]}`}>
                        {categoryLabels[post.category]}
                      </span>
                      {post.isSecret && (
                        <span className="interior-badge text-xs md:text-sm px-2 py-1 md:px-3 md:py-2 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100">
                          🔒 비밀글
                        </span>
                      )}
                    </div>
                    <span className="text-xs md:text-sm text-interior-500 dark:text-interior-400">
                      {new Date(post.createdAt).toLocaleDateString('ko-KR')}
                    </span>
                  </div>

                                                       <div className="mb-3 md:mb-4">
                    <h2 className="text-lg md:text-xl font-bold text-interior-900 dark:text-interior-100 mb-2 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors leading-tight font-casual">
                      <Link href={`/community/post/${post.id}`}>
                        {post.isSecret ? '🔒 비밀 게시글' : post.title}
                      </Link>
                    </h2>
                    <p className="text-base md:text-lg text-interior-600 dark:text-interior-300 line-clamp-2 mb-3 md:mb-4 font-casual">
                      {post.content}
                    </p>
                     
                    {/* Representative Image */}
                    {post.images.length > 0 && (
                      <div className="mb-3 md:mb-4">
                        <img
                          src={post.images[0]}
                          alt="게시글 대표 이미지"
                          className="w-full h-32 md:h-48 object-cover rounded-lg border border-interior-200 dark:border-interior-700"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 md:space-x-4 text-xs md:text-sm text-interior-500 dark:text-interior-400">
                      <span className="flex items-center">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="hidden sm:inline">{post.author}</span>
                        <span className="sm:hidden">{post.author.length > 6 ? post.author.substring(0, 6) + '...' : post.author}</span>
                      </span>
                      <span className="flex items-center">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {post.viewCount}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        {post.commentCount}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        {post.likeCount}
                      </span>
                    </div>

                                        <div className="flex flex-wrap gap-1 md:gap-2">
                      {post.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="text-xs bg-interior-100 dark:bg-interior-800 text-interior-600 dark:text-interior-300 px-2 py-1 rounded-full">
                          #{tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="text-xs bg-interior-100 dark:bg-interior-800 text-interior-600 dark:text-interior-300 px-2 py-1 rounded-full">
                          +{post.tags.length - 3}
                        </span>
                      )}
                    </div>
                </div>
                </article>
              ))
            ) : (
              <div className="interior-card p-12 text-center">
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-2xl font-semibold text-interior-900 dark:text-interior-100 mb-2">
                  검색 결과를 찾을 수 없습니다
                </h3>
                <p className="text-interior-600 dark:text-interior-300 mb-6">
                  다른 검색어를 시도하거나 카테고리를 변경해보세요.
                </p>
                <Link href="/community/write" className="interior-button-primary">
                  첫 게시글 작성하기
                </Link>
              </div>
          )}
        </div>

          {/* Pagination */}
          {sortedPosts.length > 0 && (
            <div className="flex justify-center mt-12">
              <nav className="flex items-center space-x-2">
                <button className="interior-button-secondary px-3 py-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button className="interior-button-primary px-3 py-2">1</button>
                <button className="interior-button-secondary px-3 py-2">2</button>
                <button className="interior-button-secondary px-3 py-2">3</button>
                <button className="interior-button-secondary px-3 py-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </nav>
            </div>
          )}
            </>
          )}

                    {/* 커뮤니티 라운지 Tab - 모던하고 임팩트 있는 디자인 */}
          {activeTab === 'lounge' && (
            <div className="space-y-6">
              {/* 서브 탭 - 독립적인 알약 모양 디자인 */}
              <div className="flex justify-center items-center space-x-4">
                <button 
                  onClick={() => setActiveLoungeTab('free')}
                  className={`flex items-center space-x-3 px-8 py-4 text-base font-bold rounded-full transition-all duration-300 transform shadow-lg ${
                    activeLoungeTab === 'free' 
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white scale-110 shadow-xl' 
                      : 'bg-white dark:bg-interior-800 text-interior-700 dark:text-interior-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:shadow-xl hover:scale-105 border-2 border-blue-200 dark:border-blue-700'
                  }`}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                  </svg>
                  <span>자유게시판</span>
                </button>
                
                <button 
                  onClick={() => setActiveLoungeTab('knowhow')}
                  className={`flex items-center space-x-3 px-8 py-4 text-base font-bold rounded-full transition-all duration-300 transform shadow-lg ${
                    activeLoungeTab === 'knowhow' 
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white scale-110 shadow-xl' 
                      : 'bg-white dark:bg-interior-800 text-interior-700 dark:text-interior-300 hover:bg-green-50 dark:hover:bg-green-900/20 hover:shadow-xl hover:scale-105 border-2 border-green-200 dark:border-green-700'
                  }`}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27A6.516 6.516 0 0 1 9.5 16 6.5 6.5 0 0 1 3 9.5 6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5z"/>
                  </svg>
                  <span>인테리어노하우</span>
                </button>
                
                <button 
                  onClick={() => setActiveLoungeTab('product')}
                  className={`flex items-center space-x-3 px-8 py-4 text-base font-bold rounded-full transition-all duration-300 transform shadow-lg ${
                    activeLoungeTab === 'product' 
                      ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white scale-110 shadow-xl' 
                      : 'bg-white dark:bg-interior-800 text-interior-700 dark:text-interior-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:shadow-xl hover:scale-105 border-2 border-purple-200 dark:border-purple-700'
                  }`}
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 2V4H2V6H7V8H4V10H7V12H2V14H7V16H4V18H7V20H2V22H7C8.1 22 9 21.1 9 20V4C9 2.9 8.1 2 7 2M22 8V6H11V8H22M22 12V10H11V12H22M22 16V14H11V16H22M22 20V18H11V20H22Z"/>
                  </svg>
                  <span>제품추천</span>
                </button>
              </div>

              {/* 배경 이미지와 콘텐츠 컨테이너 */}
              <div className={`relative min-h-[400px] rounded-2xl overflow-hidden shadow-2xl ${
                activeLoungeTab === 'free' 
                  ? 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20' 
                  : activeLoungeTab === 'knowhow'
                  ? 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20'
                  : 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20'
              }`}>
                {/* 배경 이미지 */}
                <div className="absolute inset-0 opacity-10 dark:opacity-5">
                  {activeLoungeTab === 'free' && (
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1200&h=800&fit=crop&q=80')] bg-cover bg-center"></div>
                  )}
                  {activeLoungeTab === 'knowhow' && (
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=800&fit=crop&q=80')] bg-cover bg-center"></div>
                  )}
                  {activeLoungeTab === 'product' && (
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=800&fit=crop&q=80')] bg-cover bg-center"></div>
                  )}
                </div>
                
                {/* 콘텐츠 영역 */}
                <div className="relative z-10 p-6">

              {/* 게시글 작성 버튼 */}
              <div className="flex justify-end">
                <button
                  onClick={() => setShowWriteModal(true)}
                  className={`px-6 py-2 rounded-lg font-medium transition-colors text-white ${
                    activeLoungeTab === 'free' ? 'bg-blue-500 hover:bg-blue-600' :
                    activeLoungeTab === 'knowhow' ? 'bg-green-500 hover:bg-green-600' :
                    'bg-purple-500 hover:bg-purple-600'
                  }`}
                >
                  작성하기
                </button>
              </div>

              {/* 게시글 목록 - 개선된 스타일 */}
              <div className="space-y-3 max-w-4xl mx-auto">
                {loungePosts
                  .filter(post => post.category === activeLoungeTab)
                  .map((post) => (
                  <div 
                    key={post.id} 
                    className="interior-card p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setSelectedLoungePost(post)}
                  >
                    <div className="flex space-x-4">
                      {/* 썸네일 이미지 */}
                      {post.thumbnailImage && (
                        <div className="flex-shrink-0">
                          <img
                            src={post.thumbnailImage}
                            alt={post.title}
                          className="w-20 h-20 object-cover rounded-lg"
                            onError={(e) => {
                              console.error('썸네일 이미지 로드 실패:', post.thumbnailImage)
                              e.currentTarget.src = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea8?w=400&h=300&fit=crop'
                            }}
                        />
                          </div>
                        )}
                      
                      {/* 게시글 내용 */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-interior-900 dark:text-interior-100 text-base mb-2 line-clamp-1 font-casual">
                          {post.title}
                        </h3>
                        <p className="text-interior-700 dark:text-interior-300 text-sm mb-2 line-clamp-2 font-casual">
                          {post.content}
                        </p>
                        
                        {/* 하단 정보 */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-interior-500 dark:text-interior-400">
                            {post.author}
                          </span>
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleLoungeLike(post.id)
                              }}
                              className="flex items-center space-x-1 text-interior-500 dark:text-interior-400 hover:text-red-500 transition-colors"
                            >
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                              </svg>
                              <span className="text-xs">{post.likeCount}</span>
                            </button>
                            <span className="text-xs text-interior-500 dark:text-interior-400">
                              댓글 {post.commentCount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
                  </div>
                ))}
              </div>

              {/* 더보기 버튼 */}
              <div className="text-center py-4">
                <button className="text-interior-500 dark:text-interior-400 hover:text-accent-500 transition-colors">
                  더보기
                </button>
              </div>
                </div>
              </div>
                      </div>
                    )}

          {/* 게시글 상세 모달 - 모바일 최적화 */}
          {selectedLoungePost && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 md:p-4">
              <div className="relative max-w-2xl w-full max-h-[95vh] md:max-h-[85vh] overflow-hidden">
                {/* 모달 컨테이너 */}
                <div className="relative">
                  {/* 모달 본체 - 모바일 최적화 */}
                  <div className="bg-white dark:bg-interior-800 border-2 border-interior-200 dark:border-interior-700 relative z-10 rounded-xl md:rounded-2xl overflow-hidden shadow-2xl">
                    <div className="p-4 md:p-6 max-h-[90vh] md:max-h-[80vh] overflow-y-auto scrollbar-hide">
                                            {/* 닫기 버튼 - 모바일 최적화 */}
                      <button
                        onClick={() => setSelectedLoungePost(null)}
                        className="absolute top-2 right-2 md:top-4 md:right-4 w-8 h-8 md:w-8 md:h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center z-30 transition-colors shadow-lg"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>

                      {/* 모달 헤더 - 모바일 최적화 */}
                      <div className="text-center mb-4 md:mb-6 pr-8">
                        <h2 className="text-lg md:text-xl font-bold text-interior-900 dark:text-interior-100 leading-tight">
                          {selectedLoungePost.title}
                        </h2>
                      </div>

                  {/* 작성자 정보 */}
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-xs">
                        {selectedLoungePost.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-interior-900 dark:text-interior-100 text-sm">
                        {selectedLoungePost.author}
                      </p>
                      <p className="text-xs text-interior-500 dark:text-interior-400">
                        {selectedLoungePost.createdAt}
                      </p>
                    </div>
                  </div>

                      {/* 썸네일 이미지 - 모바일 최적화 */}
                      {selectedLoungePost.thumbnailImage && (
                        <div className="mb-4 md:mb-6 flex justify-center">
                          <div className="w-full max-w-sm md:w-80 h-64 md:h-80 relative">
                            <img
                              src={selectedLoungePost.thumbnailImage}
                              alt={selectedLoungePost.title}
                              className="w-full h-full object-cover rounded-lg md:rounded-xl border-2 md:border-4 border-interior-200 dark:border-interior-600 shadow-lg"
                              onError={(e) => {
                                console.error('상세 이미지 로드 실패:', selectedLoungePost.thumbnailImage)
                                e.currentTarget.src = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea8?w=400&h=300&fit=crop'
                              }}
                            />
                            {/* 이미지 장식 프레임 - 모바일 최적화 */}
                            <div className="absolute inset-0 border border-interior-300 dark:border-interior-500 rounded-lg md:rounded-xl pointer-events-none"></div>
                          </div>
                        </div>
                      )}

                      {/* 게시글 내용 - 모바일 최적화 */}
                      <div className="mb-4 md:mb-6 text-center">
                        <p className="text-interior-700 dark:text-interior-300 leading-relaxed text-sm md:text-base lg:text-lg">
                          {selectedLoungePost.content}
                        </p>
                      </div>

                      {/* 좋아요 버튼 - 모바일 최적화 */}
                      <div className="flex items-center justify-center mb-4 md:mb-6">
                        <button
                          onClick={() => handleLoungeLike(selectedLoungePost.id)}
                          className="flex items-center space-x-2 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-full text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors min-h-[44px]"
                        >
                          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          <span className="font-medium text-sm md:text-base">{selectedLoungePost.likeCount}</span>
                        </button>
                      </div>

                      {/* 댓글 섹션 - 모바일 최적화 */}
                      <div className="border-t-2 border-interior-200 dark:border-interior-700 pt-4 md:pt-6">
                        <h3 className="font-bold text-interior-900 dark:text-interior-100 mb-3 md:mb-4 text-center text-base md:text-lg">
                          💬 댓글 {selectedLoungePost.comments.length}개
                        </h3>

                        {/* 댓글 목록 - 모바일 최적화 */}
                        {selectedLoungePost.comments.length > 0 && (
                          <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
                            {selectedLoungePost.comments.map((comment) => (
                              <div key={comment.id} className="bg-interior-50 dark:bg-interior-700 p-3 md:p-4 rounded-lg">
                                <div className="flex items-start space-x-3">
                                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-interior-400 to-interior-500 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-white font-medium text-xs md:text-sm">
                                      {comment.author.charAt(0)}
                                    </span>
                                  </div>
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-2">
                                      <span className="font-bold text-interior-900 dark:text-interior-100 text-sm md:text-base">
                                        {comment.author}
                                      </span>
                                      <span className="text-xs text-interior-500 dark:text-interior-400">
                                        {comment.createdAt}
                                      </span>
                                    </div>
                                    <p className="text-interior-700 dark:text-interior-300 text-sm md:text-base">
                                      {comment.content}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* 댓글 작성 - 모바일 최적화 */}
                        <form onSubmit={(e) => handleLoungeCommentSubmit(selectedLoungePost.id, e)} className="bg-interior-50 dark:bg-interior-700 p-3 md:p-4 rounded-lg">
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-accent-400 to-accent-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-white font-medium text-xs md:text-sm">현</span>
                            </div>
                            <div className="flex-1">
                              <textarea
                                value={newLoungeComment}
                                onChange={(e) => setNewLoungeComment(e.target.value)}
                                placeholder="댓글을 작성하세요..."
                                className="w-full p-3 border border-interior-200 dark:border-interior-600 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent resize-none text-sm md:text-base"
                                rows={3}
                                maxLength={200}
                              />
                              <div className="flex justify-between items-center mt-2">
                                <span className="text-xs text-interior-500 dark:text-interior-400">
                                  {newLoungeComment.length}/200
                                </span>
                                <button
                                  type="submit"
                                  className="bg-accent-500 hover:bg-accent-600 text-white px-4 py-2 md:px-6 md:py-2 rounded-lg font-medium transition-colors text-sm md:text-base min-h-[44px]"
                                >
                                  댓글 작성
                                </button>
                              </div>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 게시글 작성 모달 */}
          {showWriteModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-interior-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  {/* 모달 헤더 */}
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-interior-900 dark:text-interior-100">
                      {activeLoungeTab === 'free' ? '자유게시판' : 
                       activeLoungeTab === 'knowhow' ? '인테리어노하우' : '제품추천'} 글쓰기
                    </h2>
                    <button
                      onClick={() => {
                        setShowWriteModal(false)
                        setUploadedImages([])
                        setSelectedThumbnail('')
                      }}
                      className="text-interior-500 dark:text-interior-400 hover:text-interior-700 dark:hover:text-interior-200"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
        </div>

                  {/* 작성 폼 */}
                  <form onSubmit={handleLoungePostSubmit} className="space-y-4">
                    <input
                      type="text"
                      value={newLoungeTitle}
                      onChange={(e) => setNewLoungeTitle(e.target.value)}
                      placeholder="제목을 입력하세요..."
                      className="w-full p-3 border border-interior-200 dark:border-interior-700 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      maxLength={100}
                      required
                    />
                    <textarea
                      value={newLoungePost}
                      onChange={(e) => setNewLoungePost(e.target.value)}
                      placeholder={
                        activeLoungeTab === 'free' ? '자유롭게 이야기를 나눠보세요...' :
                        activeLoungeTab === 'knowhow' ? '인테리어 노하우를 공유해주세요...' :
                        '좋은 제품을 추천해주세요...'
                      }
                      className="w-full p-3 border border-interior-200 dark:border-interior-700 rounded-lg resize-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      rows={6}
                      maxLength={500}
                      required
                    />

                    {/* 이미지 업로드 섹션 */}
                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-interior-900 dark:text-interior-100">
                        이미지 업로드 (최대 5장, 5MB 이하)
                      </label>
                      
                      {/* 파일 업로드 버튼 */}
                      <div className="flex items-center space-x-4">
                        <input
                          type="file"
                          id="image-upload"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <label
                          htmlFor="image-upload"
                          className="flex items-center space-x-2 px-4 py-2 border border-interior-300 dark:border-interior-600 rounded-lg cursor-pointer hover:bg-interior-50 dark:hover:bg-interior-800 transition-colors"
                        >
                          <svg className="w-5 h-5 text-interior-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          <span className="text-sm text-interior-700 dark:text-interior-300">이미지 추가</span>
                        </label>
      </div>

                      {/* 업로드된 이미지 미리보기 */}
                      {uploadedImages.length > 0 && (
                        <div className="space-y-3">
                          <div className="text-sm font-medium text-interior-900 dark:text-interior-100">
                            업로드된 이미지 ({uploadedImages.length}장)
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            {uploadedImages.map((imageUrl, index) => (
                              <div key={index} className="relative group">
                                <img
                                  src={imageUrl}
                                  alt={`업로드된 이미지 ${index + 1}`}
                                  className="w-full h-24 object-cover rounded-lg border border-interior-200 dark:border-interior-700"
                                  onError={(e) => {
                                    console.error('이미지 로드 실패:', imageUrl)
                                    e.currentTarget.style.display = 'none'
                                  }}
                                />
                                
                                {/* 썸네일 선택 버튼 */}
                                <button
                                  type="button"
                                  onClick={() => setSelectedThumbnail(imageUrl)}
                                  className={`absolute top-1 left-1 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-medium transition-colors ${
                                    selectedThumbnail === imageUrl
                                      ? 'bg-blue-500 border-blue-500 text-white'
                                      : 'bg-white border-interior-300 text-interior-600 hover:bg-blue-50'
                                  }`}
                                >
                                  {selectedThumbnail === imageUrl ? '✓' : 'T'}
                                </button>
                                
                                {/* 삭제 버튼 */}
                                <button
                                  type="button"
                                  onClick={() => handleImageRemove(imageUrl)}
                                  className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                          
                          {/* 썸네일 선택 안내 */}
                          {uploadedImages.length > 1 && (
                            <div className="text-xs text-interior-500 dark:text-interior-400">
                              💡 T 버튼을 클릭하여 대표 이미지(썸네일)를 선택하세요
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-xs text-interior-500 dark:text-interior-400">
                        {newLoungePost.length}/500
                      </span>
                      <div className="space-x-2">
                        <button
                          type="button"
                          onClick={() => {
                            setShowWriteModal(false)
                            setUploadedImages([])
                            setSelectedThumbnail('')
                          }}
                          className="px-4 py-2 text-interior-600 dark:text-interior-400 hover:text-interior-800 dark:hover:text-interior-200 transition-colors"
                        >
                          취소
                        </button>
                        <button
                          type="submit"
                          className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors text-white ${
                            activeLoungeTab === 'free' ? 'bg-blue-500 hover:bg-blue-600' :
                            activeLoungeTab === 'knowhow' ? 'bg-green-500 hover:bg-green-600' :
                            'bg-purple-500 hover:bg-purple-600'
                          }`}
                        >
                          게시하기
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
} 