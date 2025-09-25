// frontend/src/components/common/AnswerButton.tsx

import { useEffect } from 'react';

interface AnswerButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
}

/**
 * 취향 검사 질문의 개별 답변 버튼 컴포넌트
 * 
 * @description
 * 취향 검사에서 A/B 선택지를 표시하는 버튼 컴포넌트입니다.
 * 호버 효과와 선택 가능한 상태를 시각적으로 표현하며, 클릭 시 답변을 처리합니다.
 * 
 * @features
 * - 회색 배경에서 파란색으로 호버 시 색상 변화
 * - 테두리 색상도 함께 변화하는 일관된 디자인
 * - 부드러운 전환 애니메이션
 * - 왼쪽 정렬된 텍스트 레이아웃
 * - 전체 너비를 차지하는 버튼 크기
 * - 커서 포인터로 클릭 가능함을 표시
 * 
 * @param {string} text - 버튼에 표시할 답변 텍스트
 * @param {function} onClick - 버튼 클릭 시 호출되는 콜백 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 답변 버튼 컴포넌트
 */
export default function AnswerButton({ text, onClick, className = '' }: AnswerButtonProps) {
  useEffect(() => {
    // 컴포넌트가 마운트될 때 한 번만 스타일 추가
    const styleId = 'answer-button-hover-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        @media (hover: hover) and (pointer: fine) {
          .answer-button:hover {
            background-color: #fef2f2 !important;
            border-color: #dc2626 !important;
            color: #ef4444 !important;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <button
      onClick={onClick}
      tabIndex={-1}
      className={`
        answer-button
        w-full h-[clamp(44px,6vw,60px)] rounded-lg mx-auto 
        bg-gray-50 text-gray-700 border-2 border-gray-200 
        px-[clamp(12px,2.5vw,24px)] text-[clamp(14px,2.2vw,18px)] 
        transition-colors cursor-pointer flex items-center justify-center
        outline-none select-none
        ${className}
      `}
      style={{
        WebkitTapHighlightColor: 'transparent',
        WebkitUserSelect: 'none',
        userSelect: 'none',
        outline: 'none'
      }}
    >
      {text}
    </button>
  );
}
