import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import ServiceDescriptionModal from '../../components/modal/ServiceDescriptionModal';

export default function FailurePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  const handleServiceDescription = () => {
    setIsServiceModalOpen(true);
  };

  const handleMovieRating = () => {
    navigate('/search');
  };

  const handlePreferenceTest = () => {
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-md mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-screen">
        
        {/* 메인 메시지 */}
        <div className="text-center mb-12">
          <h1 className="text-2xl font-bold text-black mb-8">
            아직 OO할 수 없어요
          </h1>

          {/* 원형 다이어그램 */}
          <div className="mb-8">
            <div className="w-64 h-64 rounded-full bg-gray-300 flex items-center justify-center relative mx-auto">
              <span className="text-lg font-medium text-gray-700">
                팝콘 캐릭터
              </span>
            </div>
          </div>

          <p className="text-base text-gray-700 leading-relaxed">
            N개 이상의 영화를 평가해야<br />
            OO할 수 있어요
          </p>
        </div>

        {/* 액션 버튼들 */}
        <div className="w-full space-y-4">
          <button
            onClick={handleServiceDescription}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-full text-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            서비스 설명 보기
          </button>
          
          <button
            onClick={handleMovieRating}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-full text-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            영화 평가하러 가기
          </button>
        </div>
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />

      {/* Service Description Modal */}
      <ServiceDescriptionModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        onStartTest={handlePreferenceTest}
      />
    </div>
  );
}