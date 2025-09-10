'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ArrowLeft, MessageCircle, User, Calendar, Eye, Share2, Reply } from 'lucide-react';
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
  likes: number;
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
  likes: number;
  comments: Comment[];
}

interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
}

// Mock 데이터
const mockQAPost: QAPost = {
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
  likes: 23,
  answers: [
    {
      id: '1',
      designer: '공간디자이너',
      designerCompany: '',
      content: '안녕하세요! 33㎡ 원룸에서 수납공간을 최대한 확보하면서도 넓어 보이게 만드는 방법에 대해 자세히 설명드리겠습니다.\n\n먼저 벽면을 활용한 수납 시스템 구축이 핵심입니다. 침실과 거실이 분리되지 않은 원룸에서는 벽면 공간을 최대한 활용해야 합니다. 침대 헤드보드 뒤쪽 벽면에 선반을 설치하거나, 침대 양쪽 벽면에 수직 수납 시스템을 구축하는 것이 좋습니다. 특히 천장까지 연결된 수직 수납 시스템은 시각적으로 공간을 확장시키는 효과가 있습니다.\n\n거울을 전략적으로 배치하는 것도 중요합니다. 침대 맞은편 벽면이나 창문 반대편 벽면에 큰 거울을 설치하면 공간이 두 배로 넓어 보이는 효과를 얻을 수 있습니다. 또한 침대 아래 공간을 활용한 수납 시스템도 추천드립니다. 침대 프레임을 높게 만들어 그 아래에 서랍이나 수납박스를 배치하면 추가적인 수납공간을 확보할 수 있습니다.\n\n작은 공간에서는 수직 공간 활용이 핵심입니다. 책장이나 수납장을 천장까지 올려서 설치하고, 상단에는 자주 사용하지 않는 물건들을 보관하세요. 또한 다기능 가구를 활용하는 것도 좋은 방법입니다. 소파 침대로 사용할 수 있는 가구나, 식탁과 책상이 겸용되는 가구를 선택하면 공간을 더 효율적으로 활용할 수 있습니다.\n\n마지막으로 의자 선택도 중요한 요소입니다. 작은 공간에서는 접이식 의자나 스택 가능한 의자를 선택하는 것이 좋습니다. 특히 LG의 스마트 의자 시리즈는 공간 효율성과 편안함을 동시에 제공하는 제품으로 추천드립니다. 관련 제품은 아래 링크에서 확인하실 수 있습니다:\n\nhttps://living.lge.co.kr/item?productId=G25070006732\nhttps://living.lge.co.kr/item?productId=G25070001437',
      createdAt: '2025-09-11',
      isVerified: true,
      likes: 45,
      comments: [
        {
          id: '1',
          author: '이지은',
          content: '정말 도움이 되는 답변 감사합니다! 벽면 수납 시스템 구체적으로 어떻게 설치하면 좋을까요?',
          createdAt: '2025-09-16',
          likes: 3
        },
        {
          id: '2',
          author: '박서준',
          content: '저도 비슷한 고민이 있었는데 좋은 정보네요. 거울 배치 위치에 대한 팁도 있나요?',
          createdAt: '2025-09-17',
          likes: 1
        }
      ]
    }
  ]
};

export default function QADetailPage() {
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
            href="/#consultation"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            전문가Q&A로 돌아가기
          </Link>
        </div>

        <div className="interior-space__card">
          {/* 질문 */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{mockQAPost.title}</h1>
            
            {/* 질문자 정보 */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="font-medium text-gray-900">{maskName(mockQAPost.author)}</span>
                <span>{new Date(mockQAPost.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {mockQAPost.views}
                </span>
                <button className="flex items-center hover:text-blue-600 transition-colors">
                  <Share2 className="w-4 h-4 mr-1" />
                  공유
                </button>
              </div>
            </div>

            {/* 질문 내용 */}
            <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-2xl max-w-none mb-6">
              <p className="text-gray-700 leading-relaxed">{mockQAPost.content}</p>
            </div>

            {/* 태그 */}
            <div className="flex flex-wrap gap-2">
              {mockQAPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* 전문가 답변 */}
          {mockQAPost.answers.length > 0 && (
            <div className="border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">전문가 답변</h2>
              {mockQAPost.answers.map((answer) => (
                <div key={answer.id} className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <User className="w-5 h-5 text-blue-600" />
                      <div>
                        <span className="font-medium text-gray-900">{answer.designer}</span>
                        {answer.isVerified && (
                          <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                            인증
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{new Date(answer.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="prose prose-sm sm:prose lg:prose-lg xl:prose-2xl max-w-none mb-4">
                    <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {answer.content.split('\n').map((line, index) => {
                        // URL 패턴을 찾아서 링크로 변환
                        const urlRegex = /(https?:\/\/[^\s]+)/g;
                        const parts = line.split(urlRegex);
                        
                        return (
                          <div key={index}>
                            {parts.map((part, partIndex) => {
                              if (urlRegex.test(part)) {
                                return (
                                  <a
                                    key={partIndex}
                                    href={part}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:text-blue-800 underline break-all"
                                  >
                                    {part}
                                  </a>
                                );
                              }
                              return part;
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 댓글 */}
                  {answer.comments.length > 0 && (
                    <div className="border-t pt-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">댓글 ({answer.comments.length})</h3>
                      <div className="space-y-4">
                        {answer.comments.map((comment) => (
                          <div key={comment.id} className="bg-white rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-900">{maskName(comment.author)}</span>
                              <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <p className="text-gray-700">{comment.content}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 댓글 작성 */}
                  <div className="border-t pt-4 mt-4">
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
              ))}
            </div>
          )}

          {/* 답변이 없는 경우 */}
          {mockQAPost.answers.length === 0 && (
            <div className="border-t pt-8 text-center">
              <div className="text-gray-500 mb-4">
                <MessageCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-lg">아직 전문가 답변이 없습니다.</p>
                <p className="text-sm">전문가가 답변을 준비 중입니다.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}