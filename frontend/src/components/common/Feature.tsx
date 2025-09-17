// frontend/src/components/common/Feature.tsx

interface FeatureProps {
  text: string;
  className?: string;
}

/**
 * 개별 특징 키워드를 표시하는 태그 컴포넌트
 * 
 * @description
 * 영화 취향 유형의 개별 특징을 태그 형태로 표시하는 작은 컴포넌트입니다.
 * UserFeatureSection에서 사용되며, 일관된 디자인으로 특징을 표시합니다.
 * 
 * @features
 * - 파란색 배경의 태그 디자인
 * - 중앙 정렬된 텍스트
 * - 둥근 모서리 스타일
 * - 작은 폰트 사이즈
 * - 반응형 패딩
 * 
 * @param {string} text - 표시할 특징 텍스트
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 특징 태그 컴포넌트
 */
export default function Feature({ text, className = '' }: FeatureProps) {
  return (
    <div className={`px-1.5 py-0.5 rounded-full bg-red-100 text-xs text-red-600 whitespace-nowrap cursor-pointer ${className}`}>
      {text}
    </div>
  );
}