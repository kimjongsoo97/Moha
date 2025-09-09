import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import ServiceDescriptionModal from '../../components/modal/ServiceDescriptionModal';

export default function SignUpSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  // 페이지 로드 시 애니메이션 효과
  useEffect(() => {
    // 3초 후 자동으로 홈으로 이동하는 타이머 (선택사항)
    // const timer = setTimeout(() => {
    //   navigate('/');
    // }, 3000);
    // return () => clearTimeout(timer);
  }, [navigate]);

  const handleServiceDescription = () => {
    setIsServiceModalOpen(true);
  };

  const handleMovieRating = () => {
    // 영화 평가 페이지로 이동
    navigate('/');
    // 또는 영화 평가 전용 페이지가 있다면
    // navigate('/movie/rating');
  };

  const handlePreferenceTest = () => {
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-md mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-screen">
        
        {/* 성공 아이콘 */}
        <div className="mb-12">
          <div className="w-32 h-32 rounded-full border-4 border-black bg-gray-200 flex items-center justify-center relative">
            {/* X 표시 (와이어프레임에 맞춰) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-1 bg-black transform rotate-45 absolute"></div>
              <div className="w-16 h-1 bg-black transform -rotate-45 absolute"></div>
            </div>
          </div>
        </div>

        {/* 환영 메시지 */}
        <div className="text-center mb-16">
          <h1 className="text-3xl font-bold text-black mb-4">
            OOO님 환영해요!
          </h1>
          <p className="text-lg text-gray-600">
            가입이 완료되었어요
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

        {/* 추가 안내 메시지 */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            이제 다양한 영화를 평가하고<br />
            친구들과 취향을 비교해보세요!
          </p>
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