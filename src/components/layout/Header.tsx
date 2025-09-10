'use client';

import Link from 'next/link';

export default function Header() {

  return (
    <header className="bg-black w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-12">
          {/* 타이틀 */}
          <Link href="/" className="text-white text-center">
            <span className="text-lg md:text-xl font-bold">LG전자 Home Style 인테리어 이야기</span>
          </Link>
        </div>
      </div>
    </header>
  );
}