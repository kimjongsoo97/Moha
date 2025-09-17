// frontend/src/components/common/PreferenceChemyCard.tsx

import {
  COMPATIBILITY_DESCRIPTIONS,
  PERSONALITY_IMAGES,
  PERSONALITY_NAMES,
} from "../../constants/CompatibilityData";

interface PreferenceChemyCardProps {
  type: "best" | "worst";
  personalityTypeId: string;
  percentage: number;
  resultId: string;
}

/**
 * 영화 취향 유형 간의 궁합 정보를 표시하는 카드 컴포넌트
 *
 * @description
 * 사용자의 영화 취향 유형과 다른 유형 간의 호환성을 시각적으로 표시합니다.
 * 최고 궁합(best)과 최악 궁합(worst) 두 가지 타입을 지원하며, 각각 다른 색상으로 구분됩니다.
 *
 * @features
 * - 궁합 유형별 색상 구분 (최고: 초록색, 최악: 빨간색)
 * - 유형별 이미지와 이름 표시
 * - 호환성 퍼센트 표시
 * - 궁합에 대한 설명 텍스트
 * - 원형 이미지 컨테이너
 * - 반응형 레이아웃
 *
 * @param {'best' | 'worst'} type - 궁합 타입 (최고/최악)
 * @param {string} personalityTypeId - 대상 유형의 ID
 * @param {number} percentage - 호환성 퍼센트 (0-100)
 * @param {string} resultId - 현재 사용자 유형 ID (현재 미사용)
 * @returns {JSX.Element} 궁합 카드 컴포넌트
 */
export default function PreferenceChemyCard({
  type,
  personalityTypeId,
  percentage,
  resultId,
}: PreferenceChemyCardProps) {
  const isBest = type === "best";
  const bgColor = isBest ? "bg-green-50" : "bg-red-50";
  const iconBgColor = isBest ? "bg-green-100" : "bg-red-100";
  const textColor = isBest ? "text-custom-red" : "text-custom-black";
  const percentageColor = isBest ? "text-green-600" : "text-red-600";
  const descriptionColor = isBest ? "text-green-700" : "text-red-700";
  const titleText = isBest ? "BEST" : "WORST";

  const personalityName =
    PERSONALITY_NAMES[personalityTypeId as keyof typeof PERSONALITY_NAMES];
  const imagePath =
    PERSONALITY_IMAGES[personalityTypeId as keyof typeof PERSONALITY_IMAGES];
  const description = COMPATIBILITY_DESCRIPTIONS[type];

  return (
    <div className={`border border-1 border-gray-200 rounded-lg p-4 shadow-sm`}>
      <div className="flex items-center justify-between mb-1">
        <h3 className={`font-bold ${textColor} text-lg`}>{titleText}</h3>
        <div className={`text-2xl font-bold ${percentageColor}`}>
          {percentage}%
        </div>
      </div>
      <div className="flex items-center mb-3">
        <img
          src={imagePath}
          alt={personalityName}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="flex items-center mb-3">

        <div className="flex-1">
          <h3 className={`font-bold ${textColor} text-lg`}>
            {personalityName}
          </h3>
          <p className='text-custom-darkgray text-sm'z>{description}</p>
        </div>
      </div>
    </div>
  );
}
