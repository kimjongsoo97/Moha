// frontend/src/pages/test/TestResult.tsx

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import Button from '../../components/common/Button';
import MovieCard from '../../components/common/movieList/MovieCard';
import MyPreferenceResult from '../../components/container/MyPreferenceResult';
import PreferenceChemySection from '../../components/section/PreferenceChemySection';
import { MOVIE_PERSONALITY_TYPES } from '../../constants/MoviePersonalityData';
import type { MoviePersonalityType } from '../../types/movie/MoviePersonalityType';

export default function PreferenceTestResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);

  // 이전 페이지에서 전달받은 답변 데이터
  const answers = location.state?.answers as string[] || [];

  const getResult = (): MoviePersonalityType => {
    // 각 질문별로 A/B 선택에 따른 점수 계산
    const scores = {
      detective: 0,    // 복선과 의미 추적
      artist: 0,       // 실험적 작품
      blockbuster: 0,  // 흥행작 선호
      twist: 0,        // 반전과 서스펜스
      romantic: 0,     // 감정 몰입
      action: 0,       // 액션과 스릴
      fantasy: 0,      // 판타지와 SF
      comedy: 0        // 코미디
    };

    // 질문별 가중치 적용
    answers.forEach((answer, index) => {
      const isA = answer === 'A';
      
      switch (index) {
        case 0: // 상영관 선택
          if (isA) scores.artist += 2; // 예술·독립 상영관
          else scores.blockbuster += 2; // 멀티플렉스
          break;
        case 1: // 무드 선택
          if (isA) scores.romantic += 2; // 관계와 감정
          else scores.action += 2; // 긴장과 타격감
          break;
        case 2: // 예고편 시선
          if (isA) scores.detective += 2; // 연출·화면구성
          else scores.romantic += 2; // 장면 분위기
          break;
        case 3: // 시놉시스 선택
          if (isA) scores.romantic += 2; // 현실적 일상
          else scores.fantasy += 2; // 판타지·SF
          break;
        case 4: // 오프닝 10분
          if (isA) scores.detective += 2; // 편집·미장센
          else scores.comedy += 2; // 이야기 흐름
          break;
        case 5: // 중반 갈등
          if (isA) scores.romantic += 2; // 인물 감정
          else scores.action += 2; // 추격·반전
          break;
        case 6: // 러닝타임
          if (isA) scores.artist += 2; // 길어도 좋다
          else scores.comedy += 2; // 짧고 경쾌하게
          break;
        case 7: // 엔딩 스타일
          if (isA) scores.detective += 2; // 열린 결말
          else scores.comedy += 2; // 명확한 결말
          break;
        case 8: // 엔딩 크레딧
          if (isA) scores.artist += 2; // 해석 정리
          else scores.comedy += 2; // 재밌었다
          break;
        case 9: // 한 줄 평
          if (isA) scores.detective += 2; // 숨은 의미
          else scores.comedy += 2; // 그냥 재밌다
          break;
        case 10: // 영화 볼 때 누구와
          if (isA) scores.artist += 2; // 혼자 집중
          else scores.comedy += 2; // 친구·연인과
          break;
        case 11: // 시리즈물
          if (isA) scores.detective += 2; // 천천히 감상
          else scores.blockbuster += 2; // 정주행
          break;
      }
    });

    // 가장 높은 점수를 가진 유형 찾기
    const maxScore = Math.max(...Object.values(scores));
    const resultType = Object.keys(scores).find(key => scores[key as keyof typeof scores] === maxScore) as keyof typeof scores;
    
    // 결과 타입에 맞는 MoviePersonalityType 반환
    const personalityType = MOVIE_PERSONALITY_TYPES.find(type => type.id === resultType);
    
    if (!personalityType) {
      // 기본값으로 첫 번째 유형 반환
      return MOVIE_PERSONALITY_TYPES[0];
    }
    
    return personalityType;
  };

  const result = getResult();

  const handleDetailedRecommendation = () => {
    navigate('/login');
  };

  const handleShareResult = () => {
    setShowModal(true);
  };

  const handleRetakeTest = () => {
    navigate('/test/preview');
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };


  const recommendedMovies = result.recommendedMovies;

  // 답변 데이터가 없으면 테스트 페이지로 리다이렉트
  if (!answers.length) {
    navigate('/preference/preview');
    return null;
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">

        {/* 결과 카드 */}
        <MyPreferenceResult result={result} />

        {/* TODO : RowMovieSection.tsx 분리 */}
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
        <PreferenceChemySection result={result} />

        {/* 버튼들 */}
        <div className="space-y-3 px-4">
          <Button onClick={handleDetailedRecommendation} text="더 자세한 추천받기" className="bg-green-600 text-white hover:bg-green-700"/>
          <Button onClick={handleShareResult} text="결과 공유하기" className="bg-yellow-500 text-white hover:bg-yellow-600"/>
          <Button onClick={handleRetakeTest} text="다시 검사하기" className="bg-blue-600 text-white hover:bg-blue-700"/>
        </div>

      </div>

      <Footer />
      <BottomNavigation 
        currentPath="/preference/preview" 
        onNavigate={(path) => navigate(path)} 
      />


      {/* TODO : 모달 컴포넌트 분리 */}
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