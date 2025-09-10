'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'

// 댓글 타입 정의
interface Comment {
  id: string
  author: string
  content: string
  createdAt: string
  isSecret: boolean
  replies: Reply[]
}

// 대댓글 타입 정의
interface Reply {
  id: string
  author: string
  content: string
  createdAt: string
  isSecret: boolean
}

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

// 더미 데이터 - 기본 게시글들
const dummyPosts: Post[] = [
  {
    id: '4',
    title: '신축 아파트 32평 리빙룸 인테리어 컨설팅 부탁드립니다',
    content: `안녕하세요! 신축 아파트 입주를 앞두고 있는데, 리빙룸 인테리어에 대해 전문가의 조언을 구하고 싶습니다.

## 🏠 아파트 정보
- **면적**: 32평 (약 106㎡)
- **구조**: 3룸 + 2욕실
- **입주 예정**: 2024년 3월
- **현재 상태**: 신축 아파트 (도면 단계)

## 📐 도면 및 공간 구성
첨부된 도면을 보시면 알 수 있듯이, 리빙룸이 남향으로 되어 있어 햇빛이 잘 들어오는 구조입니다. 하지만 공간이 다소 좁아 보여서 효율적인 활용 방법을 찾고 있습니다.

## 🎨 원하는 인테리어 스타일
- **전체 톤**: 모던하고 세련된 느낌
- **컬러**: 화이트 베이스에 그레이 액센트
- **재질**: 나무와 대리석을 조합한 자연스러운 느낌
- **분위기**: 깔끔하면서도 따뜻한 가족 공간

## 💰 예산 계획
- **총 예산**: 1,500만원 ~ 2,000만원
- **우선순위**: 
  1. 바닥재 및 벽면 마감
  2. 주방 시스템 키친
  3. 조명 및 가구
  4. 액세서리 및 소품

## 🖼️ 참고하고 싶은 공간 사진
첨부된 이미지들은 제가 좋아하는 인테리어 스타일입니다. 특히 오픈 컨셉 주방과 거실이 연결된 구조가 마음에 듭니다.

## ❓ 구체적인 질문사항
1. **공간 분리**: 거실과 주방을 어떻게 효과적으로 분리할 수 있을까요?
2. **수납 공간**: 32평에 맞는 효율적인 수납 시스템은?
3. **조명 계획**: 자연광을 살리면서도 분위기 있는 조언은?
4. **가구 배치**: 어떤 가구부터 구매하는 것이 좋을까요?

## 📅 일정
- **설계 및 계획**: 1-2개월
- **시공**: 2-3개월
- **입주**: 2024년 3월

전문가님들의 다양한 의견과 조언을 기다리고 있습니다. 특히 비슷한 평수의 아파트를 인테리어하신 경험이 있으시다면 더욱 감사하겠습니다!`,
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
  }
]

// URL 파라미터에서 새 게시글 정보 확인하여 동적으로 게시글 생성
const getPostById = (id: string): Post => {
  // URL 파라미터에서 새 게시글 정보 확인
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search)
    const newPostData = urlParams.get('newPost')
    
    if (newPostData) {
      try {
        const newPost = JSON.parse(decodeURIComponent(newPostData))
        if (newPost.id === id) {
          return newPost
      }
    } catch (error) {
        console.error('새 게시글 파싱 오류:', error)
      }
    }
  }
  
  // 기본 게시글 반환
  return dummyPosts.find(post => post.id === id) || dummyPosts[0]
}

const dummyComments: Comment[] = [
  {
    id: '1',
    author: '공간디자이너 1',
         content: `안녕하세요! 32평 신축 아파트 리빙룸 인테리어 컨설팅에 대해 정성스럽게 답변드리겠습니다.

먼저 공간 분리 전략부터 말씀드리면, 주방과 거실 사이에 바 카운터를 설치하는 것을 추천합니다. 이렇게 하면 시각적 분리와 기능적 연결을 동시에 달성할 수 있어요. 필요시에는 접을 수 있는 반투명 파티션으로 공간의 유연성을 확보할 수도 있습니다. 바닥재도 주방은 타일, 거실은 나무 바닥으로 차별화해서 구역감을 형성하는 것이 좋겠어요.

수납 시스템은 TV 벽면 전체를 수납장으로 활용하는 것을 제안합니다. 깊이는 30cm 정도로 하면 충분할 것 같아요. 주방 한쪽 벽면에는 깊은 팬트리를 설치하고, 소파 아래나 커피테이블에도 수납 기능을 추가하면 좋겠습니다.

조명 계획은 LED 다운라이트로 전체 밝기를 확보하고, 주방에는 펜던트 조명 2개, 거실에는 플로어 스탠드와 테이블 램프를 배치하는 것이 좋겠어요. 코너에는 LED 스트립으로 간접조명을 추가하면 분위기가 한층 좋아질 것입니다.

가구 배치 우선순위는 주방 시스템 키친을 1순위로 하고, 그 다음에 거실 가구, 마지막으로 수납 가구와 액세서리 순서로 진행하는 것이 좋겠습니다.

예산 배분은 주방 시스템에 800만원(40%), 바닥재와 벽면에 400만원(20%), 가구에 500만원(25%), 조명과 액세서리에 300만원(15%) 정도로 계획하시면 됩니다.

일정은 상세 설계와 도면 작업을 1-2주차에, 주방 시스템 제작과 설치를 3-4주차에, 바닥재와 벽면 마감을 5-6주차에, 가구 배치와 조명 설치를 7-8주차에, 마지막으로 액세서리와 최종 마감을 9-10주차에 진행하시면 됩니다.

컬러 팔레트는 화이트와 그레이를 메인으로 하고, 내추럴 우드를 액센트로, 블랙을 포인트 컬러로 사용하시면 고급스러운 느낌을 줄 수 있어요.

더 자세한 상담이 필요하시다면 언제든 연락주세요!`,
    createdAt: '2024-01-12 15:30',
    isSecret: false,
    replies: [
      {
        id: '1-1',
        author: '인테리어초보',
        content: '정말 상세하고 전문적인 답변 감사합니다! 바 카운터 아이디어가 특히 마음에 들어요. 혹시 바 카운터 높이와 폭은 어떻게 하면 좋을까요?',
        createdAt: '2024-01-12 16:45',
        isSecret: false
      },
      {
        id: '1-2',
        author: '공간디자이너 1',
        content: '바 카운터 표준 사이즈는 높이 110cm, 폭 60cm입니다. 32평 공간에는 길이 180-200cm 정도가 적당해요. 의자 높이는 75cm로 맞춰주시면 됩니다!',
        createdAt: '2024-01-12 17:20',
        isSecret: false
      }
    ]
  },
  {
    id: '2',
    author: '공간디자이너 2',
         content: `32평 리빙룸 컨설팅 답변드립니다!

공간 최적화의 핵심은 작은 공간을 시각적으로 확장시키는 것입니다. 작은 공간에서는 벽을 최소화하는 것이 좋아요. 오픈 컨셉을 유지하면서 주방에서 바카운터를 거쳐 거실, 베란다로 이어지는 Z자형 동선을 만드는 것이 자연스러운 흐름을 만들어줍니다. 수직 공간도 활용해서 천장까지 이어지는 수납장을 만들면 수평 공간을 절약할 수 있어요.

주방 시스템은 L자형으로 한쪽 벽면을 활용하는 것이 효율적입니다. 아일랜드 카운터는 바 역할과 주방 작업공간을 겸용할 수 있어서 추천해요. 빌트인 오븐과 전자레인지를 사용하면 공간을 절약할 수 있습니다.

예산 효율화를 위해서는 단계별로 시공하는 것이 좋아요. 1차로 주방, 2차로 바닥과 벽, 3차로 가구와 조명 순서로 진행하시면 됩니다. 3-4월 봄 시즌 할인을 활용해서 가구를 구매하시고, 간단한 벽면 마감은 직접 작업하시면 비용을 절약할 수 있어요.

더 구체적인 도면 분석이나 3D 시뮬레이션이 필요하시다면 언제든 연락주세요!`,
    createdAt: '2024-01-13 10:15',
    isSecret: false,
    replies: []
  },
  {
    id: '3',
    author: '공간디자이너 3',
         content: `32평 리빙룸 전문가 컨설팅 답변드립니다!

핵심 키워드는 "스마트 & 스타일리시"입니다. 공간 분리 솔루션으로는 접을 수 있는 가벽형 바 카운터를 추천해요. 필요할 때는 공간을 확장할 수 있고, 평상시에는 접어둘 수 있어서 유연하게 사용할 수 있습니다. 주방과 거실 경계에는 10cm 폭의 액센트 타일을 사용해서 구역감을 주는 것도 좋은 방법이에요. 조명으로도 구분할 수 있어요. 주방은 밝은 화이트, 거실은 따뜻한 웜톤으로 하면 자연스럽게 구분됩니다.

수납 최적화 전략은 천장 수납을 활용하는 것입니다. 주방 위 천장에 숨겨진 수납공간을 만들면 수평 공간을 절약할 수 있어요. 모든 가구에 수납 기능을 추가하고, TV 벽면 전체를 수납장으로 활용하는 것도 좋은 방법입니다.

컬러와 재질 조합은 화이트와 내추럴 우드를 메인으로 하고, 블랙과 골드를 포인트로 사용하면 고급스러운 느낌을 줄 수 있어요. 재질은 대리석 카운터와 나무 바닥, 메탈 액센트를 조합하는 것이 좋겠습니다.

특별 제안으로는 스마트홈 시스템을 설치해서 조명, 커튼, 온도를 자동으로 제어하는 것입니다. 다기능 가구로는 소파 베드나 확장형 테이블을 사용하고, 공기정화 식물과 자연 소재를 활용한 그린 인테리어도 추천해요.

더 자세한 상담이나 방문 견적이 필요하시면 연락주세요!`,
    createdAt: '2024-01-13 14:20',
    isSecret: false,
    replies: []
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

export default function PostDetailPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<Post | null>(null)
  const [comments, setComments] = useState<Comment[]>(dummyComments)
  const [newComment, setNewComment] = useState('')
  const [newReply, setNewReply] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [isCommentSecret, setIsCommentSecret] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  // 컴포넌트 마운트 시 게시글 데이터 설정
  React.useEffect(() => {
    const currentPost = getPostById(params.id)
    setPost(currentPost)
    setLikeCount(currentPost.likeCount)
  }, [params.id])

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(prev => prev - 1)
    } else {
      setLikeCount(prev => prev + 1)
    }
    setIsLiked(!isLiked)
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    const comment: Comment = {
      id: Date.now().toString(),
      author: '현재사용자',
      content: newComment,
      createdAt: new Date().toLocaleString('ko-KR'),
      isSecret: isCommentSecret,
      replies: []
    }

    setComments(prev => [comment, ...prev])
    setNewComment('')
    setIsCommentSecret(false)
  }

  const handleReplySubmit = (commentId: string, e: React.FormEvent) => {
    e.preventDefault()
    if (!newReply.trim()) return

    const reply: Reply = {
      id: Date.now().toString(),
      author: '현재사용자',
      content: newReply,
      createdAt: new Date().toLocaleString('ko-KR'),
      isSecret: false
    }

    setComments(prev => prev.map(comment => 
      comment.id === commentId 
        ? { ...comment, replies: [...comment.replies, reply] }
        : comment
    ))

    setNewReply('')
    setReplyingTo(null)
  }

  // 로딩 상태 표시
  if (!post) {
    return (
      <div className="min-h-screen bg-interior-50 dark:bg-interior-950 flex items-center justify-center">
          <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-accent-500 mx-auto mb-4"></div>
          <p className="text-lg text-interior-600 dark:text-interior-400">게시글을 불러오는 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-interior-50 dark:bg-interior-950">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-interior-900 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <span className={`interior-badge ${categoryColors[post.category]} bg-white/20 text-white border-white/30`}>
                {categoryLabels[post.category]}
              </span>
              {post.isSecret && (
                <span className="interior-badge bg-red-500/20 text-red-100 border-red-300/30">
                  🔒 비밀글
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center justify-center space-x-6 text-interior-100 text-sm">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {post.author}
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date(post.createdAt).toLocaleDateString('ko-KR')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Post Content */}
          <article className="interior-card p-8 mb-8">
            {/* Post Meta Information */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-interior-200 dark:border-interior-700">
              <div className="flex items-center space-x-4 text-sm text-interior-500 dark:text-interior-400">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  조회수 {post.viewCount}
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  댓글 {post.commentCount}
                </span>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isLiked 
                      ? 'bg-red-500 text-white' 
                      : 'bg-interior-100 dark:bg-interior-800 text-interior-600 dark:text-interior-300 hover:bg-red-50 dark:hover:bg-red-900/20'
                  }`}
                >
                  <svg className="w-5 h-5" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>{likeCount}</span>
                </button>

                <button className="flex items-center space-x-2 px-4 py-2 bg-interior-100 dark:bg-interior-800 text-interior-600 dark:text-interior-300 rounded-lg hover:bg-interior-200 dark:hover:bg-interior-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 3.75a.75.75 0 01.632 0l2.25 1.5a.75.75 0 010 1.264l-2.25 1.5a.75.75 0 01-.632 0l-2.25-1.5a.75.75 0 010-1.264l2.25-1.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7.5 5.25v4.5a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-4.5a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75zm6 0v4.5a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-4.5a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 7.5h4.5a.75.75 0 01.75.75v1.5a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75-.75v-1.5a.75.75 0 01.75-.75zm0 6h4.5a.75.75 0 01.75.75v1.5a.75.75 0 01-.75.75h-4.5a.75.75 0 01-.75-.75v-1.5a.75.75 0 01.75-.75z" />
                  </svg>
                  <span>공유</span>
                </button>
              </div>
            </div>

            {/* Post Content with Images */}
            <div className="prose prose-lg max-w-none text-interior-900 dark:text-interior-100">
              <div className="space-y-6">
                {/* 첫 번째 텍스트 블록 */}
                <div className="text-lg leading-relaxed">
                  안녕하세요! 2024년 3월에 입주 예정인 신축 아파트에 대한 리빙룸 인테리어 컨설팅을 받고 싶어서 글을 남깁니다. 
                </div>

                <div className="text-lg leading-relaxed">
                  현재 32평(약 106㎡) 규모의 3룸 2욕실 구조로 되어 있는데, 리빙룸 공간을 어떻게 구성하면 좋을지 전문가님들의 조언을 기다리고 있습니다. 
                  특히 남향으로 되어 있어 햇빛이 잘 들어오는 구조이지만, 공간이 다소 좁아 보여서 효율적인 활용 방법을 찾고 있어요.
                </div>
                
                {/* 첫 번째 이미지 - 아파트 도면 */}
                <div className="text-center">
                  <img
                    src={post.images[0]}
                    alt="32평 아파트 리빙룸 도면"
                    className="w-full max-w-4xl h-auto rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => setSelectedImage(post.images[0])}
                  />
                </div>

                {/* 두 번째 이미지 - 원하는 스타일 */}
                <div className="text-center">
                  <img
                    src={post.images[1]}
                    alt="원하는 인테리어 스타일 참고 이미지"
                    className="w-full max-w-4xl h-auto rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => setSelectedImage(post.images[1])}
                  />
                </div>

                {/* 원하는 인테리어 스타일 섹션 */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-interior-800 dark:text-interior-200">🎨 원하는 인테리어 스타일</h3>
                  <div className="text-lg leading-relaxed space-y-3">
                    <p>
                      전체적으로는 모던하고 세련된 느낌을 원하고 있어요. 컬러는 화이트를 베이스로 하고 그레이를 액센트로 사용하고 싶습니다. 
                      재질은 나무와 대리석을 조합해서 자연스럽고 따뜻한 느낌을 주고 싶어요.
                    </p>
                    <p>
                      가장 중요한 것은 깔끔하면서도 따뜻한 가족 공간이 되는 것입니다. 
                      너무 차갑거나 딱딱한 느낌보다는 편안하게 쉴 수 있는 공간이 되었으면 좋겠어요.
                    </p>
              </div>
            </div>
            
                {/* 세 번째 이미지 - 예산 계획 */}
                <div className="text-center">
                  <img
                    src={post.images[2]}
                    alt="예산 계획 및 우선순위"
                    className="w-full max-w-4xl h-auto rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => setSelectedImage(post.images[2])}
                  />
                </div>

                {/* 예산 계획 섹션 */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-interior-800 dark:text-interior-200">💰 예산 계획</h3>
                  <div className="text-lg leading-relaxed space-y-3">
                    <p>
                      예산은 총 1,500만원에서 2,000만원 정도로 계획하고 있어요. 
                      이 예산 안에서 가장 중요한 것부터 차례대로 진행하고 싶습니다.
                    </p>
                    <p>
                      우선순위는 바닥재와 벽면 마감을 1순위로 하고, 그 다음에 주방 시스템 키친을 설치하고 싶어요. 
                      그 다음에는 조명과 가구를 구매하고, 마지막으로 액세서리와 소품으로 마무리하려고 합니다.
                    </p>
                  </div>
                </div>

                {/* 네 번째 이미지 */}
                <div className="text-center">
                  <img
                    src={post.images[3]}
                    alt="LED 조명 디자인"
                    className="w-full max-w-4xl h-auto rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => setSelectedImage(post.images[3])}
                  />
                </div>

                {/* 예산 섹션 */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-interior-800 dark:text-interior-200">💰 예산</h3>
                  <div className="bg-interior-50 dark:bg-interior-800 p-6 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
                      <div><strong>총 예산:</strong> 800만원</div>
                      <div><strong>벽면 작업:</strong> 150만원</div>
                      <div><strong>바닥재:</strong> 300만원</div>
                      <div><strong>조명:</strong> 100만원</div>
                      <div><strong>가구:</strong> 250만원</div>
                    </div>
                  </div>
            </div>

                {/* 다섯 번째 이미지 */}
                <div className="text-center">
                  <img
                    src={post.images[4]}
                    alt="바닥재와 가구 배치"
                    className="w-full max-w-4xl h-auto rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => setSelectedImage(post.images[4])}
                  />
                </div>

                {/* 구체적인 질문사항 섹션 */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-interior-800 dark:text-interior-200">❓ 구체적인 질문사항</h3>
                  <div className="text-lg leading-relaxed space-y-3">
                    <p>
                      가장 궁금한 것은 거실과 주방을 어떻게 효과적으로 분리할 수 있는지입니다. 
                      오픈 컨셉으로 하면서도 어느 정도 구역을 나눌 수 있는 방법이 있을까요?
                    </p>
                    <p>
                      그리고 32평이라는 제한된 공간에서 효율적인 수납 시스템을 어떻게 만들 수 있는지도 궁금해요. 
                      작은 공간을 최대한 활용할 수 있는 수납 아이디어가 있다면 알려주세요.
                    </p>
                    <p>
                      조명 계획도 중요한데, 남향으로 햇빛이 잘 들어오는 구조이지만 
                      밤에는 분위기 있는 조명으로 공간을 아름답게 만들고 싶어요.
                    </p>
                    <p>
                      마지막으로 가구 배치에 대해서도 궁금합니다. 
                      어떤 가구부터 구매하는 것이 좋고, 어떤 순서로 배치하면 효율적일까요?
                    </p>
                  </div>
                </div>

                {/* 일정 섹션 */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-interior-800 dark:text-interior-200">📅 일정</h3>
                  <div className="text-lg leading-relaxed space-y-3">
                    <p>
                      일정은 설계와 계획을 1-2개월 정도로 잡고 있어요. 
                      이 시간 동안 전문가님들과 상담하고 구체적인 계획을 세우고 싶습니다.
                    </p>
                    <p>
                      시공은 2-3개월 정도로 예상하고 있어요. 
                      입주 예정일이 2024년 3월이니 그 전에 모든 작업을 마무리하고 싶습니다.
                    </p>
                  </div>
                </div>

                {/* 마무리 텍스트 */}
                <div className="text-lg leading-relaxed">
                  전문가님들의 다양한 의견과 조언을 기다리고 있습니다. 
                  특히 비슷한 평수의 아파트를 인테리어하신 경험이 있으시다면 더욱 감사하겠습니다!
                </div>
                      </div>
                    </div>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-interior-200 dark:border-interior-700">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag: string, index: number) => (
                  <span key={index} className="text-sm bg-interior-100 dark:bg-interior-800 text-interior-600 dark:text-interior-300 px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                  ))}
                </div>
          </div>
        </article>

          {/* Comments Section */}
          <div className="interior-card p-8">
            <h3 className="text-2xl font-display font-semibold text-interior-900 dark:text-interior-100 mb-6">
              댓글 ({comments.length})
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <div className="flex items-start space-x-4">
                <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                    placeholder="댓글을 작성하세요..."
                    className="interior-textarea min-h-[100px]"
                required
              />
            </div>
                <div className="flex flex-col space-y-3">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="commentSecret"
                      checked={isCommentSecret}
                      onChange={(e) => setIsCommentSecret(e.target.checked)}
                      className="w-4 h-4 text-accent-600 bg-interior-100 border-interior-300 rounded focus:ring-accent-500 focus:ring-2"
                    />
                    <label htmlFor="commentSecret" className="ml-2 text-sm text-interior-600 dark:text-interior-400">
                      비밀 댓글
                    </label>
                  </div>
                  <button
              type="submit"
                    className="interior-button-primary px-6 py-3"
                  >
                    댓글 작성
                  </button>
                </div>
              </div>
          </form>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="border-b border-interior-200 dark:border-interior-700 pb-6 last:border-b-0">
                  {/* Comment */}
                  <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-interior-900 dark:text-interior-100">
                          {comment.author}
                        </span>
                        {comment.isSecret && (
                          <span className="interior-badge bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100 text-xs">
                            🔒 비밀
                          </span>
                        )}
                        <span className="text-sm text-interior-500 dark:text-interior-400">
                          {comment.createdAt}
                        </span>
                  </div>
                </div>
                    <p className="text-interior-700 dark:text-interior-300 leading-relaxed">
                      {comment.content}
                    </p>
                    <div className="mt-3">
                      <button
                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        className="text-sm text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
                      >
                        답글
                      </button>
          </div>
        </div>

                  {/* Reply Form */}
                  {replyingTo === comment.id && (
                    <form onSubmit={(e) => handleReplySubmit(comment.id, e)} className="ml-8 mb-4">
                      <div className="flex items-start space-x-3">
                        <textarea
                          value={newReply}
                          onChange={(e) => setNewReply(e.target.value)}
                          placeholder="답글을 작성하세요..."
                          className="interior-textarea flex-1 min-h-[80px]"
                          required
                        />
                        <button
                          type="submit"
                          className="interior-button-secondary px-4 py-2"
                        >
                          답글 작성
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Replies List */}
                  {comment.replies.length > 0 && (
                    <div className="ml-8 space-y-3">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="bg-interior-50 dark:bg-interior-800/50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-interior-900 dark:text-interior-100">
                              {reply.author}
                            </span>
                            <span className="text-sm text-interior-500 dark:text-interior-400">
                              {reply.createdAt}
                            </span>
                          </div>
                          <p className="text-interior-700 dark:text-interior-300 text-sm">
                            {reply.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Link href="/community" className="interior-button-secondary">
              ← 목록으로 돌아가기
            </Link>
            <div className="flex space-x-3">
              <button className="interior-button-secondary">
                수정
              </button>
              <button className="interior-button-secondary text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300">
                삭제
              </button>
        </div>
      </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="전체 크기 이미지"
              className="max-w-full max-h-full object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-75 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
} 