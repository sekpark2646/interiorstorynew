'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ArrowLeft, MessageCircle, User, Calendar, Eye, Share2, Reply, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface SpaceShowcasePost {
  id: string;
  title: string;
  author: string;
  content: string;
  images: string[];
  tags: string[];
  spaceType: string;
  style: string;
  area: number;
  createdAt: string;
  views: number;
  likes: number;
  comments: Comment[];
}

interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
  replies: Reply[];
}

interface Reply {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
}

// Mock 데이터
const mockSpaceShowcasePost: SpaceShowcasePost = {
  id: '1',
  title: '오브제컬렉션 노크온 냉장고로 꾸며본 신혼주방',
  author: '김민지',
  content: '안녕하세요! 신혼집 주방을 LG 오브제컬렉션 노크온 냉장고를 중심으로 꾸며본 후기를 공유하고 싶어요.\n\n처음 주방을 계획할 때 가장 중요하게 생각한 것은 디자인과 기능성을 모두 만족하는 가전제품이었어요. LG 오브제컬렉션 노크온 냉장고는 그 모든 조건을 완벽하게 충족해줬습니다.\n\n특히 노크온 기능은 요리 중에 손이 더러워져도 냉장고를 열 수 있어서 정말 편리해요. 그리고 스마트 인버터 컴프레서로 조용하면서도 효율적인 냉각 성능을 자랑합니다.\n\n주방 전체의 분위기가 한층 세련되고 모던해진 것 같아서 만족스러워요!',
  images: [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  ],
  tags: ['신혼주방', '오브제컬렉션', '노크온냉장고', 'LG가전'],
  spaceType: '원룸',
  style: '미니멀',
  area: 33,
  createdAt: '2025-09-15',
  views: 156,
  likes: 23,
  comments: [
    {
      id: '1',
      author: '이지은',
      content: '와 노크온 냉장고 정말 멋지네요! 실제로 사용해보니 어떤가요?',
      createdAt: '2025-09-16',
      likes: 5,
      replies: [
        {
          id: '1-1',
          author: '김민지',
          content: '요리할 때 정말 편해요! 손이 더러워져도 냉장고를 열 수 있어서 요리 효율이 확실히 좋아졌어요',
          createdAt: '2025-09-16',
          likes: 3
        },
        {
          id: '1-2',
          author: '박서준',
          content: '저도 오브제컬렉션 사용 중인데 정말 만족해요! 디자인도 너무 예쁘고요',
          createdAt: '2025-09-17',
          likes: 1
        }
      ]
    },
    {
      id: '2',
      author: '박서준',
      content: 'LG 가전으로 통일하신 게 정말 세련되네요! 다른 가전도 LG로 하셨나요?',
      createdAt: '2025-09-17',
      likes: 2,
      replies: [
        {
          id: '2-1',
          author: '김민지',
          content: '네! 전자레인지와 식기세척기도 LG로 통일했어요. 디자인이 일관성 있어서 더 깔끔해 보여요',
          createdAt: '2025-09-17',
          likes: 1
        }
      ]
    },
    {
      id: '3',
      author: '최지영',
      content: '신혼집 주방 꾸미기 참고하고 싶어요! 예산은 어느 정도 들었나요?',
      createdAt: '2025-09-18',
      likes: 4,
      replies: []
    },
    {
      id: '4',
      author: '정민수',
      content: '냉장고 용량은 얼마나 되나요? 가족 구성원이 많아서 용량이 걱정돼요',
      createdAt: '2025-09-18',
      likes: 1,
      replies: [
        {
          id: '4-1',
          author: '김민지',
          content: '870L 용량이에요! 신혼부부로는 충분하고, 나중에 아이가 생겨도 여유있을 것 같아요',
          createdAt: '2025-09-18',
          likes: 2
        }
      ]
    },
    {
      id: '5',
      author: '한소영',
      content: '오브제컬렉션 디자인이 정말 세련되네요! 색상은 어떤 걸로 선택하셨나요?',
      createdAt: '2025-09-19',
      likes: 3,
      replies: [
        {
          id: '5-1',
          author: '김민지',
          content: '매트 화이트로 선택했어요! 주방 전체 톤과 잘 어울리고 깔끔해서 만족해요',
          createdAt: '2025-09-19',
          likes: 2
        }
      ]
    }
  ]
};

export default function SpaceShowcaseDetailPage() {
  const params = useParams();
  const [newComment, setNewComment] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) {
      alert('댓글을 입력해주세요.');
      return;
    }

    setIsSubmittingComment(true);
    
    try {
      // 여기서 실제 API 호출을 구현
      console.log('댓글 작성:', {
        postId: params.id,
        content: newComment,
        createdAt: new Date().toISOString()
      });

      alert('댓글이 등록되었습니다.');
      setNewComment('');
    } catch (error) {
      console.error('댓글 작성 실패:', error);
      alert('댓글 작성에 실패했습니다.');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const maskName = (name: string) => {
    if (name.length <= 2) {
      return name[0] + '*';
    }
    return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 뒤로가기 */}
        <div className="mb-8">
          <Link
            href="/#showcase"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            내공간자랑으로 돌아가기
          </Link>
        </div>

        <div className="interior-space__card">
          {/* 제목 및 작성자 정보 */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{mockSpaceShowcasePost.title}</h1>
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="font-medium text-gray-900">{maskName(mockSpaceShowcasePost.author)}</span>
                <span>{new Date(mockSpaceShowcasePost.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {mockSpaceShowcasePost.views}
                </span>
                <button className="flex items-center hover:text-blue-600 transition-colors">
                  <Share2 className="w-4 h-4 mr-1" />
                  공유
                </button>
              </div>
            </div>

            {/* 태그 */}
            <div className="flex flex-wrap gap-2 mb-6">
              {mockSpaceShowcasePost.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* 이미지와 텍스트 콘텐츠 */}
          <div className="space-y-8 mb-8">
            {/* 첫 번째 이미지 */}
            <div className="relative w-full h-96 rounded-lg overflow-hidden">
              <Image
                src={mockSpaceShowcasePost.images[0]}
                alt="공간 이미지 1"
                fill
                className="object-cover"
              />
            </div>

            {/* 첫 번째 텍스트 */}
            <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-2xl max-w-none">
              <p className="text-gray-700 leading-relaxed">
                안녕하세요! 신혼집 주방을 LG 오브제컬렉션 노크온 냉장고를 중심으로 꾸며본 후기를 공유하고 싶어요.
              </p>
            </div>

            {/* 두 번째 이미지 */}
            <div className="relative w-full h-96 rounded-lg overflow-hidden">
              <Image
                src={mockSpaceShowcasePost.images[1]}
                alt="공간 이미지 2"
                fill
                className="object-cover"
              />
            </div>

            {/* 두 번째 텍스트 */}
            <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-2xl max-w-none">
              <p className="text-gray-700 leading-relaxed">
                처음 주방을 계획할 때 가장 중요하게 생각한 것은 디자인과 기능성을 모두 만족하는 가전제품이었어요. LG 오브제컬렉션 노크온 냉장고는 그 모든 조건을 완벽하게 충족해줬습니다.
              </p>
            </div>

            {/* 세 번째 이미지 */}
            <div className="relative w-full h-96 rounded-lg overflow-hidden">
              <Image
                src={mockSpaceShowcasePost.images[2]}
                alt="공간 이미지 3"
                fill
                className="object-cover"
              />
            </div>

            {/* 세 번째 텍스트 */}
            <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-2xl max-w-none">
              <p className="text-gray-700 leading-relaxed">
                특히 노크온 기능은 요리 중에 손이 더러워져도 냉장고를 열 수 있어서 정말 편리해요. 그리고 스마트 인버터 컴프레서로 조용하면서도 효율적인 냉각 성능을 자랑합니다.
              </p>
            </div>

            {/* 네 번째 이미지 */}
            <div className="relative w-full h-96 rounded-lg overflow-hidden">
              <Image
                src={mockSpaceShowcasePost.images[3]}
                alt="공간 이미지 4"
                fill
                className="object-cover"
              />
            </div>

            {/* 다섯 번째 이미지 */}
            <div className="relative w-full h-96 rounded-lg overflow-hidden">
              <Image
                src={mockSpaceShowcasePost.images[4]}
                alt="공간 이미지 5"
                fill
                className="object-cover"
              />
            </div>

            {/* 마지막 텍스트 */}
            <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-2xl max-w-none">
              <p className="text-gray-700 leading-relaxed">
                주방 전체의 분위기가 한층 세련되고 모던해진 것 같아서 만족스러워요! LG 오브제컬렉션 덕분에 완벽한 신혼주방을 만들 수 있었습니다.
              </p>
            </div>
          </div>

          {/* 댓글 섹션 */}
          <div className="border-t pt-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">댓글 ({mockSpaceShowcasePost.comments.length})</h2>
            
            <div className="space-y-6">
              {mockSpaceShowcasePost.comments.map((comment) => (
                <div key={comment.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{maskName(comment.author)}</span>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                      <span className="flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        {comment.likes}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3">{comment.content}</p>
                  
                  {/* 대댓글 */}
                  {comment.replies.length > 0 && (
                    <div className="ml-4 space-y-3">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="bg-white rounded-lg p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-gray-900 text-sm">{maskName(reply.author)}</span>
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              <span>{new Date(reply.createdAt).toLocaleDateString()}</span>
                              <span className="flex items-center">
                                <Heart className="w-3 h-3 mr-1" />
                                {reply.likes}
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-700 text-sm">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* 댓글 작성 */}
            <div className="border-t pt-6 mt-6">
              <form onSubmit={handleCommentSubmit} className="space-y-4">
                <div>
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="댓글을 작성해주세요..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={3}
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmittingComment || !newComment.trim()}
                    className="interior-space__btn--primary flex items-center gap-2 px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmittingComment ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        등록 중...
                      </>
                    ) : (
                      <>
                        <Reply className="w-4 h-4" />
                        댓글 등록
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}