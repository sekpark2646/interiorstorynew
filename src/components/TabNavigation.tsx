'use client';

import { useState, useRef, useEffect } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabNavigationProps {
  tabs: Tab[];
  defaultTab?: string;
}

export default function TabNavigation({ tabs, defaultTab }: TabNavigationProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);
  const [sliderStyle, setSliderStyle] = useState({ width: 0, left: 0 });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = tabs.findIndex(tab => tab.id === activeTab);

  // URL 해시 변경 감지
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && tabs.find(tab => tab.id === hash)) {
        handleTabChange(hash);
      }
    };

    // 초기 로드 시 해시 확인
    handleHashChange();

    // 해시 변경 이벤트 리스너 등록
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [tabs]);

  // 탭 변경 핸들러
  const handleTabChange = (tabId: string) => {
    if (tabId === activeTab || isTransitioning) return;
    
    setIsTransitioning(true);
    setIsVisible(false);
    
    // URL 해시 업데이트
    window.history.pushState(null, '', `#${tabId}`);
    
    // 페이드 아웃 후 탭 변경
    setTimeout(() => {
      setActiveTab(tabId);
      setIsVisible(true);
      
      // 페이드 인 완료 후 상태 리셋
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 150);
  };

  // 슬라이더 위치 업데이트
  useEffect(() => {
    const activeTabElement = tabRefs.current[activeIndex];
    
    if (activeTabElement) {
      const { offsetWidth, offsetLeft } = activeTabElement;
      setSliderStyle({
        width: offsetWidth,
        left: offsetLeft
      });
    }
  }, [activeTab, tabs, activeIndex]);

  return (
    <div className="w-full">
      {/* 탭 헤더 */}
      <div className="relative bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="relative grid grid-cols-4">
            {/* 그라디언트 슬라이더 */}
            <div
              className="absolute bottom-0 h-1 bg-gradient-to-r from-gray-800 via-gray-400 to-gray-200 rounded-t-full transition-all duration-500 ease-out shadow-lg"
              style={{
                width: `${sliderStyle.width}px`,
                left: `${sliderStyle.left}px`
              }}
            />
            
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={el => tabRefs.current[index] = el}
                onClick={() => handleTabChange(tab.id)}
                className={`relative py-3 md:py-4 px-2 md:px-4 font-medium text-xs md:text-base whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-gray-900 font-semibold'
                    : isTransitioning
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
                disabled={isTransitioning}
              >
                <span className="text-center">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* 탭 콘텐츠 */}
      <div className="tab-content">
        {tabs.map((tab, index) => {
          if (activeTab === tab.id) {
            return (
              <div
                key={tab.id}
                className={`transition-all duration-300 ease-out ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-2'
                }`}
              >
                {tab.content}
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}
