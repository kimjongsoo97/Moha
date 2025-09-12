// frontend/src/components/section/UserFeatureSection.tsx

import Feature from '../common/Feature';

interface UserFeatureSectionProps {
  items: string[];
  className?: string;
}

/**
 * 사용자의 특징을 태그 형태로 표시하는 섹션 컴포넌트
 * 
 * @description
 * 영화 취향 유형의 특징들을 키워드 태그로 표시합니다.
 * 2열 그리드 레이아웃으로 정리하여 사용자가 자신의 취향 특징을 한눈에 파악할 수 있게 합니다.
 * 
 * @components
 * - Feature: 개별 특징 키워드를 표시하는 태그 컴포넌트
 * 
 * @features
 * - 특징 키워드를 태그 형태로 표시
 * - 2열 그리드 레이아웃으로 정리
 * - Feature 컴포넌트를 통한 일관된 디자인
 * - 중앙 정렬된 텍스트
 * - 반응형 간격 조정
 * 
 * @param {string[]} items - 표시할 특징 키워드 배열
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 특징 태그 섹션 컴포넌트
 */
export default function UserFeatureSection({ items, className = '' }: UserFeatureSectionProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <h3 className="text-lg font-bold text-gray-900 mb-3">나의 특징</h3>
      <div className="grid grid-cols-2 gap-2">
        {items.map((item, index) => (
          <Feature key={index} text={item} />
        ))}
      </div>
    </div>
  );
}
