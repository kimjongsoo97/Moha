// frontend/src/components/section/FriendSearchGuideSection.tsx

interface FriendSearchGuideSectionProps {
  className?: string;
}

/**
 * 친구 검색 사용 가이드 섹션 컴포넌트
 * 
 * @description
 * 친구 검색 기능의 사용 방법을 안내하는 가이드 섹션입니다.
 * 파란색 배경의 카드 형태로 구성되어 있으며, 사용자가 쉽게 따라할 수 있는 단계별 가이드를 제공합니다.
 * 
 * @features
 * - 사용법 제목 표시
 * - 단계별 가이드 리스트
 * - 파란색 테마의 시각적 디자인
 * - 반응형 레이아웃
 * - 재사용 가능한 컴포넌트
 * 
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 친구 검색 가이드 섹션 컴포넌트
 */
export default function FriendSearchGuideSection({
  className = ''
}: FriendSearchGuideSectionProps) {
  return (
    <div className={`bg-blue-50 rounded-lg p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-blue-900 mb-2">사용법</h3>
      <ul className="text-sm text-blue-800 space-y-1">
        <li>• 친구의 이메일을 정확히 입력하세요</li>
        <li>• 검색된 친구를 클릭하면 프로필을 볼 수 있습니다</li>
        <li>• 궁합 분석 결과를 확인해보세요</li>
      </ul>
    </div>
  );
}
