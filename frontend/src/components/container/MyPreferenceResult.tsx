// frontend/src/components/container/MyPreferenceResult.tsx

import UserFeatureSection from '../section/UserFeatureSection';
import type { MoviePersonalityType } from '../../types/movie/MoviePersonalityType';

interface MyPreferenceResultProps {
  result: MoviePersonalityType;
}

/**
 * 사용자의 영화 취향 검사 결과를 표시하는 컨테이너 컴포넌트
 * 
 * @description
 * 취향 검사 결과의 핵심 정보를 카드 형태로 표시합니다.
 * 사용자의 영화 취향 유형, 설명, 이미지, 그리고 해당 유형의 특징들을 보여줍니다.
 * 
 * @components
 * - UserFeatureSection: 유형별 특징 키워드들을 태그 형태로 표시
 * 
 * @features
 * - 영화 취향 유형 이미지 표시 (원형 그라데이션 배경)
 * - 유형명과 이모지 표시
 * - 유형별 상세 설명 텍스트
 * - 특징 키워드 태그 그리드 레이아웃
 * 
 * @param {MoviePersonalityType} result - 사용자의 영화 취향 유형 정보
 * @returns {JSX.Element} 취향 검사 결과 카드 컴포넌트
 */
export default function MyPreferenceResult({ result }: MyPreferenceResultProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
      <h1 className="text-xl font-bold text-gray-900 text-center mb-6">
        나의 영화 취향은?
      </h1>

      {/* 결과 유형 */}
      <div className="text-center mb-6">
        <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mx-auto mb-4 overflow-hidden">
          <img 
            src={result.imagePath}
            alt={result.name}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <h2 className="text-2xl font-bold text-blue-600 mb-2">
          {result.emoji} {result.name}
        </h2>
        <p className="text-gray-700 leading-relaxed">{result.description}</p>
      </div>

      {/* 유형별 특징 키워드*/}
      <UserFeatureSection items={result.characteristics} />
    </div>
  );
}