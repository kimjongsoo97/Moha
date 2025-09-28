// frontend/src/components/section/PreferenceChemySection.tsx

import PreferenceChemyCard from "../common/PreferenceChemyCard";
import type { MoviePersonalityType } from "../../types/movie/MoviePersonalityType";

interface PreferenceChemySectionProps {
  result: MoviePersonalityType;
  className?: string;
}

/**
 * 다른 영화 취향 유형과의 궁합을 표시하는 섹션 컴포넌트
 *
 * @description
 * 사용자의 영화 취향 유형과 다른 유형들 간의 호환성을 보여주는 섹션입니다.
 * 최고 궁합과 최악 궁합 유형을 카드 형태로 표시하여 사용자가 어떤 유형과 잘 맞는지 알 수 있게 합니다.
 *
 * @components
 * - PreferenceChemyCard: 개별 궁합 정보를 표시하는 카드 컴포넌트 (best/worst)
 *
 * @features
 * - 최고 궁합 유형 표시 (높은 호환성)
 * - 최악 궁합 유형 표시 (낮은 호환성)
 * - 각 궁합별 호환성 퍼센트 표시
 * - 유형별 이미지와 설명 정보
 * - 시각적으로 구분되는 색상 코딩 (초록/빨강)
 *
 * @param {MoviePersonalityType} result - 사용자의 영화 취향 유형 정보 (궁합 데이터 포함)
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 궁합 섹션 컴포넌트
 */
export default function PreferenceChemySection({
  result,
  className = "",
}: PreferenceChemySectionProps) {
  return (
    <div className="p-6 mb-8">
      <h2 className="w-fit mx-auto mb-8 text-lg font-semibold text-gray-800 bg-[linear-gradient(to_top,theme(colors.question)_50%,transparent_50%)]">
        다른 유형과의 궁합
      </h2>

      {/* <div className="flex justify-center items-stretch gap-4 w-full max-w-2xl mx-auto items-stretch"> */}
      {/* Best 궁합 */}
      {/* <div className="flex-1 w-1/2">
          <PreferenceChemyCard type="best" personalityTypeId={result.compatibility.best.type} percentage={result.compatibility.best.percentage} resultId={result.id} />
        </div> */}

      {/* Worst 궁합 */}
      {/* <div className="flex-1 w-1/2">
          <PreferenceChemyCard type="worst" personalityTypeId={result.compatibility.worst.type} percentage={result.compatibility.worst.percentage} resultId={result.id} />
        </div>
      </div> */}
      <div className="flex gap-4 w-full max-w-2xl mx-auto items-stretch">
        {/* Best 궁합 */}
        <PreferenceChemyCard
          className="flex-1"
          type="best"
          personalityTypeId={result.compatibility.best.type}
          percentage={result.compatibility.best.percentage}
          resultId={result.id}
        />

        {/* Worst 궁합 */}
        <PreferenceChemyCard
          className="flex-1"
          type="worst"
          personalityTypeId={result.compatibility.worst.type}
          percentage={result.compatibility.worst.percentage}
          resultId={result.id}
        />
      </div>
    </div>
  );
}
