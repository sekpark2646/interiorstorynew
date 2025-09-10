'use client';

import { useState } from 'react';
import { Search, Plus, MessageCircle } from 'lucide-react';
import Link from 'next/link';

interface QAPost {
  id: string;
  title: string;
  author: string;
  content: string;
  tags: string[];
  spaceType: string;
  style: string;
  area: number;
  createdAt: string;
  answers: Answer[];
  views: number;
}

interface Answer {
  id: string;
  designer: string;
  designerCompany: string;
  content: string;
  moodboardLink?: string;
  drawingLink?: string;
  createdAt: string;
  isVerified: boolean;
}

const mockQAPosts: QAPost[] = [
  {
    id: '1',
    title: '33㎡ 원룸에서 수납공간을 최대한 확보하면서도 넓어 보이게 만들고 싶어요',
    author: '김민지',
    content: '현재 33㎡ 원룸에 살고 있는데, 옷과 책, 생활용품들이 너무 많아서 공간이 답답해 보여요. 수납공간을 최대한 활용하면서도 시각적으로 넓어 보이게 만들 수 있는 방법이 있을까요?',
    tags: ['원룸', '수납', '공간활용', '미니멀'],
    spaceType: '원룸',
    style: '미니멀',
    area: 33,
    createdAt: '2025-09-15',
    views: 156,
    answers: [
      {
        id: '1',
        designer: '공간디자이너',
        designerCompany: '',
        content: '안녕하세요! 작은 공간에서 수납과 시각적 확장을 동시에 해결하는 방법을 제안드립니다. 먼저 벽면을 활용한 수납 시스템을 구축하고, 거울을 전략적으로 배치하여 공간감을 확대하는 것이 효과적입니다. 특히 침대 아래 수납공간과 천장까지 연결된 수직 수납 시스템을 추천드려요.',
        moodboardLink: 'https://moodboard.example.com/room33-concept',
        drawingLink: 'https://3d.example.com/room33-layout',
        createdAt: '2024-01-16',
        isVerified: true
      }
    ]
  },
  {
    id: '2',
    title: '거실과 주방이 연결된 오픈형 구조인데, 공간 구분을 어떻게 하면 좋을까요?',
    author: '박서준',
    content: '거실과 주방이 완전히 연결된 오픈형 구조로 되어 있어서 공간 구분이 애매해요. 시각적으로 구분되면서도 통일감을 유지할 수 있는 방법이 있을까요?',
    tags: ['오픈형', '공간구분', '거실', '주방'],
    spaceType: '아파트',
    style: '모던',
    area: 84,
    createdAt: '2025-09-12',
    views: 289,
    answers: [
      {
        id: '2',
        designer: '공간디자이너',
        designerCompany: '',
        content: '오픈형 구조에서 공간 구분은 매우 중요한 요소입니다. 바 카운터나 반투명 파티션을 활용하여 시각적 구분을 만들면서도 통일감을 유지할 수 있습니다. 바닥재나 조명을 다르게 사용하는 것도 좋은 방법이에요.',
        moodboardLink: 'https://moodboard.example.com/open-space-concept',
        drawingLink: 'https://3d.example.com/space-division',
        createdAt: '2024-01-13',
        isVerified: true
      }
    ]
  },
  {
    id: '3',
    title: '침실 벽지 색상을 고민 중이에요. 편안한 분위기를 만들면서도 세련된 느낌을 주고 싶어요',
    author: '이지은',
    content: '침실 벽지 색상을 고민 중인데, 너무 밝지도 어둡지도 않은 적당한 색상을 원해요. 편안한 분위기를 만들면서도 세련된 느낌을 줄 수 있는 색상 조합이 있을까요?',
    tags: ['침실', '벽지', '색상', '인테리어'],
    spaceType: '아파트',
    style: '모던',
    area: 102,
    createdAt: '2025-09-10',
    views: 98,
    answers: [
      {
        id: '3',
        designer: '공간디자이너',
        designerCompany: '',
        content: '침실은 휴식 공간이므로 차분한 톤을 추천드립니다. 베이지나 라벤더 계열의 파스텔 톤이 편안함과 세련됨을 동시에 줄 수 있습니다. 특히 자연광이 잘 들어오는 방이라면 더욱 좋은 효과를 볼 수 있어요.',
        moodboardLink: 'https://moodboard.example.com/bedroom-colors',
        drawingLink: 'https://3d.example.com/bedroom-render',
        createdAt: '2024-01-11',
        isVerified: true
      }
    ]
  }
];


export default function SpaceConsultationTab() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = mockQAPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSearch;
  });

  const maskName = (name: string) => {
    if (name.length <= 2) {
      return name[0] + '*';
    }
    return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Consulting</h2>
            <p className="text-gray-600 mt-1">전문 디자이너에게 공간 관련 고민을 상담받고 전문적인 조언을 받아보세요</p>
          </div>
          <Link
            href="/write?type=qa"
            className="interior-space__btn--primary flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Plus className="w-5 h-5" />
            <span>질문하기</span>
          </Link>
        </div>

        {/* 검색 */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="제목, 내용, 태그로 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* 결과 개수 */}
        <div className="mb-6">
          <p className="text-gray-600">
            총 <span className="font-semibold text-blue-600">{filteredPosts.length}</span>개의 질문을 찾았습니다.
          </p>
        </div>

        {/* Q&A 목록 */}
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <div key={post.id} className="interior-space__card">
              {/* 질문 */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                    <Link href={`/qa/${post.id}`}>{post.title}</Link>
                  </h3>
                  <span className="flex items-center text-sm text-gray-500">
                    <MessageCircle className="w-4 h-4 mr-1" />
                    {post.answers.length}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>
                
                {/* 태그 */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* 질문자 정보 */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span className="font-medium text-gray-900">{maskName(post.author)}</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                  <span>{post.views} 조회</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">검색 결과가 없습니다</h3>
            <p className="text-gray-500">다른 검색어나 필터 조건을 시도해보세요.</p>
          </div>
        )}
      </div>
    </div>
  );
}