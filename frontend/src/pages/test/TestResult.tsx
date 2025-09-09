import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieCard from '../../components/common/movieList/MovieCard';

interface ResultType {
  type: string;
  description: string;
  characteristics: string[];
  compatibility: {
    best: { type: string; percentage: number };
    good: { type: string; percentage: number };
    worst: { type: string; percentage: number };
  };
}

export default function PreferenceTestResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);

  // 이전 페이지에서 전달받은 답변 데이터
  const answers = location.state?.answers as string[] || [];

  const getResult = (): ResultType => {
    const aCount = answers.filter(answer => answer === 'A').length;
    const bCount = answers.filter(answer => answer === 'B').length;
    
    if (aCount > bCount) {
      return {
        type: '감성파 영화러버',
        description: '따뜻한 감정과 깊은 스토리를 중시하는 당신! 인간의 내면과 감정에 집중한 영화들을 좋아하시는군요.',
        characteristics: ['감정이입을 잘함', '스토리 중심 선호', '여운이 긴 영화 선호', '인간관계에 관심 많음'],
        compatibility: {
          best: { type: '또 다른 감성파', percentage: 95 },
          good: { type: '균형감각파', percentage: 78 },
          worst: { type: '액션 마니아', percentage: 45 }
        }
      };
    } else {
      return {
        type: '액션 마니아',
        description: '화끈한 액션과 스릴을 즐기는 당신! 빠른 전개와 시각적 즐거움을 추구하시는군요.',
        characteristics: ['스릴과 긴장감 선호', '빠른 전개 좋아함', '시각적 효과 중시', '모험적 성향'],
        compatibility: {
          best: { type: '또 다른 액션 마니아', percentage: 92 },
          good: { type: 'SF 매니아', percentage: 81 },
          worst: { type: '감성파 영화러버', percentage: 45 }
        }
      };
    }
  };

  const result = getResult();

  const handleDetailedRecommendation = () => {
    navigate('/login');
  };

  const handleShareResult = () => {
    setShowModal(true);
  };

  const handleRetakeTest = () => {
    navigate('/preference/preview');
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const getRecommendedMovies = () => {
    if (result.type === '감성파 영화러버') {
      return [
        { id: '101', title: '라라랜드', posterUrl: 'https://readdy.ai/api/search-image?query=La%20La%20Land%20romantic%20musical%20movie%20poster%20with%20dreamy%20colorful%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20dance%20and%20music%20themes&width=200&height=300&seq=emotion1&orientation=portrait' },
        { id: '102', title: '어바웃 타임', posterUrl: 'https://readdy.ai/api/search-image?query=About%20Time%20romantic%20comedy%20drama%20movie%20poster%20with%20warm%20heartfelt%20background%20showcasing%20touching%20movie%20poster%20design%20with%20family%20and%20love%20themes&width=200&height=300&seq=emotion2&orientation=portrait' },
        { id: '103', title: '노팅힐', posterUrl: 'https://readdy.ai/api/search-image?query=Notting%20Hill%20romantic%20comedy%20movie%20poster%20with%20charming%20London%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20British%20charm%20themes&width=200&height=300&seq=emotion3&orientation=portrait' },
        { id: '104', title: '러브 액츄얼리', posterUrl: 'https://readdy.ai/api/search-image?query=Love%20Actually%20romantic%20ensemble%20movie%20poster%20with%20festive%20holiday%20background%20showcasing%20heartwarming%20movie%20poster%20design%20with%20multiple%20love%20stories&width=200&height=300&seq=emotion4&orientation=portrait' },
        { id: '105', title: '비포 선셋', posterUrl: 'https://readdy.ai/api/search-image?query=Before%20Sunset%20romantic%20drama%20movie%20poster%20with%20Paris%20sunset%20background%20showcasing%20intimate%20movie%20poster%20design%20with%20deep%20conversation%20themes&width=200&height=300&seq=emotion5&orientation=portrait' },
        { id: '106', title: '500일의 썸머', posterUrl: 'https://readdy.ai/api/search-image?query=500%20Days%20of%20Summer%20indie%20romantic%20movie%20poster%20with%20artistic%20creative%20background%20showcasing%20unique%20movie%20poster%20design%20with%20relationship%20journey%20themes&width=200&height=300&seq=emotion6&orientation=portrait' },
        { id: '107', title: '그녀', posterUrl: 'https://readdy.ai/api/search-image?query=Her%20sci-fi%20romance%20movie%20poster%20with%20minimalist%20futuristic%20background%20showcasing%20thoughtful%20movie%20poster%20design%20with%20AI%20relationship%20themes&width=200&height=300&seq=emotion7&orientation=portrait' },
        { id: '108', title: '원더', posterUrl: 'https://readdy.ai/api/search-image?query=Wonder%20family%20drama%20movie%20poster%20with%20inspiring%20uplifting%20background%20showcasing%20heartwarming%20movie%20poster%20design%20with%20acceptance%20and%20kindness%20themes&width=200&height=300&seq=emotion8&orientation=portrait' }
      ];
    } else {
      return [
        { id: '201', title: '어벤져스: 엔드게임', posterUrl: 'https://readdy.ai/api/search-image?query=Avengers%20Endgame%20superhero%20action%20movie%20poster%20with%20epic%20cosmic%20battle%20background%20showcasing%20heroic%20movie%20poster%20design%20with%20ultimate%20showdown%20themes&width=200&height=300&seq=action1&orientation=portrait' },
        { id: '202', title: '존 윅', posterUrl: 'https://readdy.ai/api/search-image?query=John%20Wick%20action%20thriller%20movie%20poster%20with%20dark%20stylish%20background%20showcasing%20intense%20movie%20poster%20design%20with%20assassin%20and%20revenge%20themes&width=200&height=300&seq=action2&orientation=portrait' },
        { id: '203', title: '매드 맥스', posterUrl: 'https://readdy.ai/api/search-image?query=Mad%20Max%20Fury%20Road%20action%20movie%20poster%20with%20desert%20wasteland%20background%20showcasing%20explosive%20movie%20poster%20design%20with%20post-apocalyptic%20chase%20themes&width=200&height=300&seq=action3&orientation=portrait' },
        { id: '204', title: '미션 임파서블', posterUrl: 'https://readdy.ai/api/search-image?query=Mission%20Impossible%20action%20spy%20movie%20poster%20with%20high-tech%20espionage%20background%20showcasing%20thrilling%20movie%20poster%20design%20with%20impossible%20stunts%20themes&width=200&height=300&seq=action4&orientation=portrait' },
        { id: '205', title: '다크 나이트', posterUrl: 'https://readdy.ai/api/search-image?query=The%20Dark%20Knight%20superhero%20crime%20movie%20poster%20with%20dark%20Gotham%20cityscape%20background%20showcasing%20intense%20movie%20poster%20design%20with%20Batman%20vigilante%20themes&width=200&height=300&seq=action5&orientation=portrait' },
        { id: '206', title: '인셉션', posterUrl: 'https://readdy.ai/api/search-image?query=Inception%20sci-fi%20action%20movie%20poster%20with%20mind-bending%20surreal%20background%20showcasing%20complex%20movie%20poster%20design%20with%20dream%20heist%20themes&width=200&height=300&seq=action6&orientation=portrait' },
        { id: '207', title: '킬 빌', posterUrl: 'https://readdy.ai/api/search-image?query=Kill%20Bill%20action%20revenge%20movie%20poster%20with%20stylized%20martial%20arts%20background%20showcasing%20artistic%20movie%20poster%20design%20with%20samurai%20revenge%20themes&width=200&height=300&seq=action7&orientation=portrait' },
        { id: '208', title: '아토믹 블론드', posterUrl: 'https://readdy.ai/api/search-image?query=Atomic%20Blonde%20action%20spy%20movie%20poster%20with%20neon%2080s%20Berlin%20background%20showcasing%20stylish%20movie%20poster%20design%20with%20female%20spy%20themes&width=200&height=300&seq=action8&orientation=portrait' }
      ];
    }
  };

  const recommendedMovies = getRecommendedMovies();

  // 답변 데이터가 없으면 테스트 페이지로 리다이렉트
  if (!answers.length) {
    navigate('/preference/preview');
    return null;
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 결과 카드 */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900 text-center mb-6">
            나의 영화 취향은?
          </h1>

          {/* 결과 유형 */}
          <div className="text-center mb-6">
            <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mx-auto mb-4 overflow-hidden">
              <img 
                src={`https://readdy.ai/api/search-image?query=${result.type} movie personality type illustration with cinema elements and character traits, showing ${result.type === '감성파 영화러버' ? 'emotional romantic movie lover with heart symbols' : 'action movie enthusiast with dynamic energy'} in friendly cartoon style&width=128&height=128&seq=result_${result.type}&orientation=squarish`}
                alt={result.type}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <h2 className="text-2xl font-bold text-blue-600 mb-2">{result.type}</h2>
            <p className="text-gray-700 leading-relaxed">{result.description}</p>
          </div>

          {/* 특징 */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-3">나의 특징</h3>
            <div className="grid grid-cols-2 gap-2">
              {result.characteristics.map((characteristic, index) => (
                <div key={index} className="bg-blue-50 text-blue-800 px-3 py-2 rounded-lg text-sm text-center">
                  {characteristic}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 추천 영화 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">나에게 맞는 추천 영화</h2>
          
          <div className="hlist pb-2">
            <div className="flex space-x-3 px-1" style={{ width: 'fit-content', minWidth: '100%' }}>
              {recommendedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  title={movie.title}
                  posterUrl={movie.posterUrl}
                  onClick={() => handleMovieClick(movie.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 다른 유형과의 궁합 */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">다른 유형과의 궁합</h2>
          
          <div className="space-y-4">
            {/* Best 궁합 */}
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-16 h-16 bg-green-100 rounded-full overflow-hidden mr-4">
                  <img 
                    src={`https://readdy.ai/api/search-image?query=${result.compatibility.best.type} movie personality type illustration with cinema elements showing ${result.type === '감성파 영화러버' ? 'another emotional movie lover with romantic themes' : 'another action enthusiast with dynamic energy'} in friendly cartoon style&width=64&height=64&seq=best_match_${result.type}&orientation=squarish`}
                    alt={result.compatibility.best.type}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-green-800 text-lg">{result.compatibility.best.type}</h3>
                    <div className="text-2xl font-bold text-green-600">
                      {result.compatibility.best.percentage}%
                    </div>
                  </div>
                  <p className="text-green-700 text-sm">
                    {result.type === '감성파 영화러버' 
                      ? '같은 감성을 공유하며 깊은 공감대를 형성할 수 있는 최고의 파트너'
                      : '함께 스릴 넘치는 모험을 즐기며 에너지를 나눌 수 있는 완벽한 동반자'
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Worst 궁합 */}
            <div className="bg-red-50 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-16 h-16 bg-red-100 rounded-full overflow-hidden mr-4">
                  <img 
                    src={`https://readdy.ai/api/search-image?query=${result.compatibility.worst.type} movie personality type illustration with cinema elements showing ${result.type === '감성파 영화러버' ? 'action movie enthusiast with dynamic energy' : 'emotional movie lover with romantic themes'} in friendly cartoon style&width=64&height=64&seq=worst_match_${result.type}&orientation=squarish`}
                    alt={result.compatibility.worst.type}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-red-800 text-lg">{result.compatibility.worst.type}</h3>
                    <div className="text-2xl font-bold text-red-600">
                      {result.compatibility.worst.percentage}%
                    </div>
                  </div>
                  <p className="text-red-700 text-sm">
                    {result.type === '감성파 영화러버' 
                      ? '영화 취향이 정반대라 함께 보기 어려울 수 있지만, 새로운 경험의 기회'
                      : '조용한 영화를 선호해 함께 즐기기 어렵지만, 서로 다른 매력을 발견할 수 있어'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 버튼들 */}
        <div className="space-y-3 px-4">
          <button
            onClick={handleDetailedRecommendation}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-green-700 transition-colors whitespace-nowrap"
          >
            더 자세한 추천받기
          </button>
          
          <button
            onClick={handleShareResult}
            className="w-full bg-yellow-500 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-yellow-600 transition-colors whitespace-nowrap"
          >
            결과 공유하기
          </button>
          
          <button
            onClick={handleRetakeTest}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            다시 검사하기
          </button>
        </div>
      </div>

      <Footer />
      <BottomNavigation 
        currentPath="/preference/preview" 
        onNavigate={(path) => navigate(path)} 
      />

      {/* 공유하기 모달 */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-information-line text-gray-600 text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">알림</h3>
              <p className="text-gray-600 mb-6">아직 구현 전입니다</p>
              <button
                onClick={() => setShowModal(false)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}