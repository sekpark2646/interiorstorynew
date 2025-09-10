'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroBanner from '@/components/HeroBanner';
import TabNavigation from '@/components/TabNavigation';
import InteriorConstructionTab from '@/components/tabs/InteriorConstructionTab';
import SpaceShowcaseTab from '@/components/tabs/SpaceShowcaseTab';
import SpaceConsultationTab from '@/components/tabs/SpaceConsultationTab';
import SpaceContentTab from '@/components/tabs/SpaceContentTab';

export default function Home() {
  const tabs = [
    {
      id: 'construction',
      label: 'Interior Portfolio',
      content: <InteriorConstructionTab />
    },
    {
      id: 'showcase',
      label: 'My Space',
      content: <SpaceShowcaseTab />
    },
    {
      id: 'consultation',
      label: 'Consulting',
      content: <SpaceConsultationTab />
    },
    {
      id: 'content',
      label: 'Style & Tip',
      content: <SpaceContentTab />
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* 히어로 배너 */}
      <HeroBanner />
      
      {/* 탭 네비게이션 */}
      <TabNavigation tabs={tabs} defaultTab="construction" />
      
      <Footer />
    </div>
  );
} 