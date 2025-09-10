'use client';

import { useState } from 'react';
import { Plus, Search, MessageCircle, Eye } from 'lucide-react';
import Link from 'next/link';

interface Post {
  id: string;
  title: string;
  author: string;
  content: string;
  images: string[];
  tags: string[];
  spaceType: string;
  style: string;
  area: number;
  likes: number;
  comments: number;
  views: number;
  createdAt: string;
}

const mockPosts: Post[] = [
  {
    id: '1',
    title: '오브제컬렉션 노크온 냉장고로 꾸며본 신혼주방',
    author: '김민지',
    content: 'LG 오브제컬렉션 노크온 냉장고를 중심으로 신혼주방을 꾸며봤어요. 세련된 디자인과 똑똑한 기능이 일상의 즐거움을 더해줍니다.',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    ],
    tags: ['신혼주방', '오브제컬렉션', '노크온냉장고', 'LG가전'],
    spaceType: '원룸',
    style: '미니멀',
    area: 33,
    likes: 24,
    comments: 8,
    views: 156,
    createdAt: '2025-09-15'
  },
  {
    id: '2',
    title: 'LG 스타일러로 처음 갖게된 나만의 드레스룸',
    author: '박서준',
    content: 'LG 스타일러 덕분에 작은 공간에도 완벽한 드레스룸을 만들 수 있었어요. 옷 관리가 이렇게 편할 줄 몰랐습니다.',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    ],
    tags: ['드레스룸', 'LG스타일러', '옷관리', '스마트홈'],
    spaceType: '아파트',
    style: '모던',
    area: 84,
    likes: 42,
    comments: 15,
    views: 289,
    createdAt: '2025-09-12'
  },
  {
    id: '3',
    title: '워시타워로 완성된 고급스런 런더리룸',
    author: '이지은',
    content: 'LG 워시타워로 세탁의 고민이 사라졌어요. 세탁부터 건조까지 한 번에 해결되는 스마트한 공간이 되었습니다.',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    ],
    tags: ['런더리룸', '워시타워', '세탁공간', '고급스러움'],
    spaceType: '아파트',
    style: '모던',
    area: 102,
    likes: 18,
    comments: 6,
    views: 98,
    createdAt: '2025-09-10'
  }
];


export default function SpaceShowcaseTab() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = mockPosts.filter(post => {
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
            <h2 className="text-2xl font-bold text-gray-900">My Space</h2>
            <p className="text-gray-600 mt-1">다른 사용자들의 공간 인테리어를 구경하고 나의 공간도 공유해보세요</p>
          </div>
          <Link
            href="/write"
            className="interior-space__btn--primary flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Plus className="w-5 h-5" />
            <span>글쓰기</span>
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
            총 <span className="font-semibold text-blue-600">{filteredPosts.length}</span>개의 게시글을 찾았습니다.
          </p>
        </div>

        {/* 게시글 목록 */}
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <div key={post.id} className="interior-space__card">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* 이미지 */}
                <div className="lg:w-80 flex-shrink-0">
                  <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg">
                    <img
                      src={post.images[0]}
                      alt={post.title}
                      className="w-full h-48 lg:h-40 object-cover"
                    />
                  </div>
                </div>

                {/* 콘텐츠 */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                        <Link href={`/space-showcase/${post.id}`}>{post.title}</Link>
                      </h3>
                      <p className="text-gray-600 line-clamp-2 mb-3">{post.content}</p>
                    </div>
                  </div>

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

                  {/* 메타 정보 */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                      <span className="font-medium text-gray-900">{maskName(post.author)}</span>
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        {post.comments}
                      </span>
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {post.views}
                      </span>
                    </div>
                  </div>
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