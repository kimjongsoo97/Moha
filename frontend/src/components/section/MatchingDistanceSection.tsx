// frontend/src/components/section/MatchingDistanceSection.tsx

interface MatchingDistanceSectionProps {
  compatibility: number;
  className?: string;
}

/**
 * 궁합 거리를 시각적으로 표시하는 섹션 컴포넌트
 * 
 * @description
 * 두 사용자 간의 영화 취향 일치도를 시각적으로 표현하는 섹션입니다.
 * 
 * @param {number} compatibility - 궁합도 (0-100)
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 궁합 거리 섹션 컴포넌트
 */
export default function MatchingDistanceSection({ compatibility, className = '' }: MatchingDistanceSectionProps) {
  return (
    <div className={`mb-6 ${className}`}>
      <h3 className="text-lg font-bold text-gray-900 mb-4">너와 나의 거리</h3>
      <div className="w-full h-32 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded-lg mb-3 overflow-hidden">
        <img 
          src="https://readdy.ai/api/search-image?query=Two%20people%20connecting%20across%20distance%20with%20movie%20reels%20and%20film%20strips%20bridging%20the%20gap%2C%20showing%20friendship%20and%20shared%20movie%20interests%20with%20warm%20colorful%20background%20representing%20compatibility%20and%20connection&width=400&height=128&seq=distance_visual&orientation=landscape"
          alt="너와 나의 거리"
          className="w-full h-full object-cover object-top"
        />
      </div>
      <p className="text-center text-gray-700 text-sm">
        영화 취향이 {compatibility}% 일치해요! 함께 볼 영화가 많을 것 같아요 🎬
      </p>
    </div>
  );
}
