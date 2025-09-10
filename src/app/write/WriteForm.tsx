'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import Link from 'next/link';

// SSR 방지를 위해 dynamic import 사용
const RichEditor = dynamic(() => import('@/components/editor/RichEditor'), {
  ssr: false,
  loading: () => (
    <div className="border border-gray-300 rounded-lg min-h-[300px] flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )
});

export default function WriteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [isPreview, setIsPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isQA, setIsQA] = useState(false);

  useEffect(() => {
    const type = searchParams.get('type');
    setIsQA(type === 'qa');
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert('제목과 내용을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 여기서 실제 API 호출을 구현
      console.log('게시글 작성:', {
        title,
        content,
        tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        type: isQA ? 'qa' : 'post',
        createdAt: new Date().toISOString()
      });

      alert(isQA ? '질문이 등록되었습니다.' : '게시글이 등록되었습니다.');
      
      // 성공 후 리다이렉트
      if (isQA) {
        router.push('/#consultation');
      } else {
        router.push('/#showcase');
      }
    } catch (error) {
      console.error('게시글 작성 실패:', error);
      alert('게시글 작성에 실패했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isQA ? '질문하기' : '새 글 작성'}
            </h1>
            <p className="text-gray-600 mt-2">
              {isQA ? '전문가에게 궁금한 것을 질문해보세요' : '나만의 공간을 공유해보세요'}
            </p>
          </div>
          <div className="flex space-x-3">
            <Link
              href={isQA ? '/#consultation' : '/#showcase'}
              className="interior-space__btn--secondary flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isQA ? '뒤로가기' : '메인으로 돌아가기'}</span>
            </Link>
            <Link
              href={isQA ? '/#consultation' : '/#showcase'}
              className="interior-space__btn--secondary"
            >
              취소
            </Link>
          </div>
        </div>

        <div className="interior-space__card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 제목 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {isQA ? '질문 제목' : '제목'}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isQA ? '궁금한 내용을 간단히 요약해주세요' : '제목을 입력해주세요'}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* 태그 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">태그</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder={isQA ? '예: 원룸, 수납, 조명 (쉼표로 구분)' : '예: 원룸, 미니멀, 수납 (쉼표로 구분)'}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* 내용 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {isQA ? '질문 내용' : '내용'}
              </label>
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <RichEditor
                  content={content}
                  onChange={setContent}
                  placeholder={isQA ? '궁금한 내용을 자세히 설명해주세요...' : '내용을 입력해주세요...'}
                />
              </div>
            </div>

            {/* 미리보기/작성 토글 */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsPreview(!isPreview)}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>{isPreview ? '편집하기' : '미리보기'}</span>
              </button>
            </div>

            {/* 미리보기 */}
            {isPreview && (
              <div className="border border-gray-300 rounded-lg p-6 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">미리보기</h3>
                <div className="prose prose-sm max-w-none">
                  <h1 className="text-2xl font-bold text-gray-900 mb-4">{title}</h1>
                  <div 
                    className="text-gray-700"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                </div>
              </div>
            )}

            {/* 제출 버튼 */}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsPreview(!isPreview)}
                className="interior-space__btn--secondary flex items-center space-x-2"
              >
                <Eye className="w-4 h-4" />
                <span>{isPreview ? '편집하기' : '미리보기'}</span>
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !title.trim() || !content.trim()}
                className="interior-space__btn--primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>{isQA ? '등록 중...' : '게시 중...'}</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>{isQA ? '질문 등록' : '게시하기'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}