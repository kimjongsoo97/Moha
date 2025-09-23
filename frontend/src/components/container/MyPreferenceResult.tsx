// frontend/src/components/container/MyPreferenceResult.tsx

import UserFeatureSection from "../section/UserFeatureSection";
import type { MoviePersonalityType } from "../../types/movie/MoviePersonalityType";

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
export default function MyPreferenceResult({
  result,
}: MyPreferenceResultProps) {
  return (
    <div className="bg-white text-center p-6 mb-8 shadow-sm rounded-xl overflow-hidden">
      {/* 결과 유형 */}

      <h1 className="text-lg text-gray-800 text-center">나의 영화 취향은</h1>
      <h2 className="text-2xl font-bold text-custom-red mb-2">
        {result.emoji} {result.name}
      </h2>

      {/* 유형별 특징 키워드 */}
      <UserFeatureSection items={result.characteristics} />

      <img
        src={result.imagePath}
        alt={result.name}
        className="w-full max-w-[500px] mx-auto h-full object-cover object-top mb-6"
      />

      <p className="bg-gray-200 rounded-xl mb-6 text-gray-700 leading-relaxed p-3 px-16">
        {result.description}
      </p>

      
    </div>
  );
}
