'use client';

import { Eye, Calendar, Tag } from 'lucide-react';
import Link from 'next/link';

interface ContentPost {
  id: string;
  title: string;
  author: string;
  content: string;
  category: string;
  tags: string[];
  image?: string;
  views: number;
  createdAt: string;
  readTime: string;
}

const mockContentPosts: ContentPost[] = [
  {
    id: '1',
    title: '2024년 인테리어 트렌드 TOP 10',
    author: '인테리어 전문가',
    content: '2024년을 이끌어갈 인테리어 트렌드를 소개합니다. 지속가능한 소재, 스마트 홈 기술, 그리고 자연 친화적 디자인이 주목받고 있어요.',
    category: '트렌드',
    tags: ['트렌드', '2024', '인테리어', '디자인'],
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    views: 1245,
    createdAt: '2024-01-15',
    readTime: '5분'
  },
  {
    id: '2',
    title: '작은 공간을 넓어 보이게 만드는 7가지 비법',
    author: '공간 디자이너',
    content: '제한된 공간에서도 시각적으로 넓어 보이게 만드는 실용적인 방법들을 소개합니다. 색상, 조명, 수납의 조화가 핵심이에요.',
    category: '팁',
    tags: ['공간활용', '팁', '수납', '조명'],
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    views: 892,
    createdAt: '2024-01-12',
    readTime: '3분'
  },
  {
    id: '3',
    title: '친환경 인테리어 소재 완벽 가이드',
    author: '환경 디자이너',
    content: '지속가능한 인테리어를 위한 친환경 소재들을 소개합니다. 건강한 공간을 만들면서도 환경을 생각하는 선택을 해보세요.',
    category: '소재',
    tags: ['친환경', '소재', '지속가능', '건강'],
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    views: 567,
    createdAt: '2024-01-10',
    readTime: '7분'
  },
  {
    id: '4',
    title: '홈오피스 인테리어 완벽 가이드',
    author: '워크스페이스 전문가',
    content: '재택근무 시대에 맞는 홈오피스 인테리어 방법을 소개합니다. 집중력 향상과 업무 효율성을 높이는 공간 설계가 핵심이에요.',
    category: '가이드',
    tags: ['홈오피스', '재택근무', '업무공간', '효율성'],
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    views: 723,
    createdAt: '2024-01-08',
    readTime: '6분'
  },
  {
    id: '5',
    title: '색상 심리학으로 보는 인테리어',
    author: '색채 전문가',
    content: '색상이 우리의 감정과 행동에 미치는 영향을 알아보고, 공간에 맞는 색상 선택 방법을 소개합니다.',
    category: '심리학',
    tags: ['색상', '심리학', '감정', '분위기'],
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    views: 445,
    createdAt: '2024-01-05',
    readTime: '4분'
  },
  {
    id: '6',
    title: '리모델링 전 꼭 알아야 할 10가지',
    author: '리모델링 전문가',
    content: '성공적인 리모델링을 위한 필수 체크리스트를 소개합니다. 예산, 일정, 계약서까지 모든 것을 준비하세요.',
    category: '리모델링',
    tags: ['리모델링', '체크리스트', '예산', '계약'],
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    views: 634,
    createdAt: '2024-01-03',
    readTime: '8분'
  }
];

export default function SpaceContentTab() {
  const sortedPosts = [...mockContentPosts].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Style & Tip</h2>
          <p className="text-gray-600 mt-1">인테리어 관련 유용한 정보와 트렌드를 확인하고 지식을 쌓아보세요</p>
        </div>

        {/* 컨텐츠 목록 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedPosts.map((post) => (
            <div key={post.id} className="interior-space__card group">
              {/* 이미지 */}
              {post.image && (
                <div className="aspect-w-16 aspect-h-9 mb-4 overflow-hidden rounded-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              
              {/* 콘텐츠 */}
              <div className="space-y-3">
                {/* 카테고리 */}
                <div className="flex items-center justify-between">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  <Link href={`/content/${post.id}`}>{post.title}</Link>
                </h3>
                
                <p className="text-sm text-gray-600 line-clamp-3">
                  {post.content}
                </p>
                
                {/* 태그 */}
                <div className="flex flex-wrap gap-1">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                  {post.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{post.tags.length - 3}
                    </span>
                  )}
                </div>
                
                {/* 메타 정보 */}
                <div className="flex items-center justify-between text-sm text-gray-500 pt-2 border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">{post.author}</span>
                    <span>•</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {post.views}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}