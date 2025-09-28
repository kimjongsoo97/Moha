// frontend/src/components/section/AnswerButtonSection.tsx

import AnswerButton from '../common/AnswerButton';

interface AnswerButtonSectionProps {
  optionA: string;
  optionB: string;
  onAnswerA: () => void;
  onAnswerB: () => void;
  className?: string;
}

/**
 * 취향 검사 질문의 A/B 답변 버튼들을 그룹화한 섹션 컴포넌트
 * 
 * @description
 * 취향 검사의 각 질문에 대한 두 가지 선택지(A, B)를 세로로 나열하여 표시합니다.
 * 사용자가 두 옵션 중 하나를 선택할 수 있도록 버튼들을 제공합니다.
 * 
 * @components
 * - AnswerButton: 개별 답변 버튼 컴포넌트 (2개 사용)
 * 
 * @features
 * - A, B 두 가지 답변 옵션 제공
 * - 세로 배치로 선택지 구분
 * - 각 버튼별 독립적인 클릭 핸들러
 * - 일정한 간격으로 버튼 배치 (space-y-4)
 * - 하단 여백으로 다음 요소와 구분
 * 
 * @param {string} optionA - A 선택지 텍스트
 * @param {string} optionB - B 선택지 텍스트
 * @param {function} onAnswerA - A 선택지 클릭 시 호출되는 콜백
 * @param {function} onAnswerB - B 선택지 클릭 시 호출되는 콜백
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 답변 버튼 섹션 컴포넌트
 */
export default function AnswerButtonSection({ 
  optionA, 
  optionB, 
  onAnswerA, 
  onAnswerB, 
  className = '' 
}: AnswerButtonSectionProps) {
  return (
    <div className={`w-full space-y-4 mb-8 ${className}`}>
      <AnswerButton 
        text={optionA}
        onClick={onAnswerA}
      />
      <AnswerButton 
        text={optionB}
        onClick={onAnswerB}
      />
    </div>
  );
}
