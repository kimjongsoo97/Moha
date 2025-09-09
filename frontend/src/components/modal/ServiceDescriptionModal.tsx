
import { useState, useEffect } from 'react';

interface ServiceDescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartTest?: () => void;
}

export default function ServiceDescriptionModal({ isOpen, onClose, onStartTest }: ServiceDescriptionModalProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const pages = [
    {
      title: "모하시네마 사용설명서",
      content: "1. 어쩌구 하기",
      description: "어쩌구를 저쩌구해요"
    },
    {
      title: "주요 기능",
      content: "2. 개인화된 추천",
      description: "당신의 취향을 분석하여\n딱 맞는 영화를 추천해드려요"
    },
    {
      title: "친구와 함께",
      content: "3. 궁합 확인하기",
      description: "친구들과 영화 취향을\n비교하고 공통 관심사를 찾아보세요"
    },
    {
      title: "시작하기",
      content: "4. 지금 바로 시작",
      description: "취향 검사를 통해\n나만의 영화 세계를 만들어보세요"
    }
  ];

  useEffect(() => {
    if (isOpen) {
      setCurrentPage(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
    if (isRightSwipe && currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleStartTest = () => {
    onClose();
    if (onStartTest) {
      onStartTest();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-200 rounded-2xl w-full max-w-sm mx-4 relative overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center z-10 cursor-pointer"
        >
          <i className="ri-close-line text-black text-lg"></i>
        </button>

        {/* Content Area */}
        <div 
          className="px-6 py-8 text-center min-h-[500px] flex flex-col justify-between"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-black mb-6">
              {pages[currentPage].title}
            </h2>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* Circle Diagram */}
            <div className="mb-8">
              <div className="w-48 h-48 rounded-full border-4 border-black bg-gray-300 relative">
                {/* X lines inside circle */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-1 bg-black transform rotate-45 absolute"></div>
                  <div className="w-32 h-1 bg-black transform -rotate-45 absolute"></div>
                  <div className="w-1 h-32 bg-black absolute"></div>
                  <div className="w-32 h-1 bg-black absolute"></div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-black mb-4">
                {pages[currentPage].content}
              </h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {pages[currentPage].description}
              </p>
            </div>
          </div>

          {/* Action Button for last page */}
          {currentPage === pages.length - 1 && (
            <div className="mb-4">
              <button
                onClick={handleStartTest}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-full text-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                취향 검사하러 가기
              </button>
            </div>
          )}
        </div>

        {/* Navigation Arrows */}
        {currentPage > 0 && (
          <button
            onClick={prevPage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center cursor-pointer"
          >
            <i className="ri-arrow-left-line text-black text-xl"></i>
          </button>
        )}

        {currentPage < pages.length - 1 && (
          <button
            onClick={nextPage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center cursor-pointer"
          >
            <i className="ri-arrow-right-line text-black text-xl"></i>
          </button>
        )}

        {/* Page Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {pages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentPage ? 'bg-black' : 'bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
