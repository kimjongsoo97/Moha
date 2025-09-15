import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';

export default function Recommend() {
  const navigate = useNavigate();
  const location = useLocation();
  const [inputValue, setInputValue] = useState('');

  const handleRecommendation = () => {
    navigate('/recommend/result');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 제목 */}
        <h1 className="text-xl font-bold text-center mb-8">내 영화 추천받기</h1>
        
        {/* 이미지와 텍스트 */}
        <div className="text-center mb-8">
          <div className="w-40 h-40 mx-auto mb-4 bg-gray-100 rounded-lg overflow-hidden">
            <img 
              src="https://readdy.ai/api/search-image?query=Modern%20minimalist%20illustration%20of%20movie%20recommendation%20concept%20with%20colorful%20simple%20background%20showing%20movie%20icons%20cinema%20elements%20and%20recommendation%20symbols%20with%20clean%20design&width=160&height=160&seq=recmain&orientation=squarish"
              alt="영화 추천"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="text-gray-600 text-sm">더 자세한 추천을 위해 입력해주세요</p>
        </div>

        {/* 입력 필드 */}
        <div className="mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="어떤 영화를 좋아하시나요?"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* 추천받기 버튼 */}
        <button
          onClick={handleRecommendation}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium cursor-pointer hover:bg-blue-700 whitespace-nowrap"
        >
          내 취향 영화 추천받기
        </button>
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
