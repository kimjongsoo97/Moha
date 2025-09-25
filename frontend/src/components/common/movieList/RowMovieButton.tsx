// frontend/src/components/common/movieList/RowMovieButton.tsx

interface RowMovieButtonProps {
  direction: "left" | "right";
  onClick: () => void;
  className?: string;
}

/**
 * 가로 스크롤 영화 리스트의 좌우 스크롤 버튼 컴포넌트
 *
 * @description
 * 영화 리스트를 좌우로 스크롤할 수 있는 버튼 컴포넌트입니다.
 * 절대 위치로 배치되어 리스트 양쪽 끝에 표시되며, 클릭 시 스크롤 동작을 실행합니다.
 *
 * @features
 * - 좌우 방향 지원 (left/right)
 * - 절대 위치로 리스트 양쪽 끝에 배치
 * - 반투명 배경과 호버 효과
 * - 부드러운 전환 애니메이션
 * - 접근성을 위한 aria-label 제공
 * - Remix Icon 사용
 * - 그림자 효과로 가시성 향상
 *
 * @param {'left' | 'right'} direction - 버튼 방향 (좌측/우측)
 * @param {function} onClick - 버튼 클릭 시 호출되는 콜백 함수
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 스크롤 버튼 컴포넌트
 */
export default function RowMovieButton({
  direction,
  onClick,
  className = "",
}: RowMovieButtonProps) {
  const isLeft = direction === "left";
  const positionClass = isLeft ? "left-2" : "right-2";
  const iconClass = isLeft ? "ri-arrow-left-s-line" : "ri-arrow-right-s-line";
  const ariaLabel = isLeft ? "왼쪽으로 스크롤" : "오른쪽으로 스크롤";
  const positionButtonClass = isLeft ? "pe-0.5" : "ps-0.5";

  return (

    <button
      onClick={onClick}
            // className={`absolute ${positionClass} top-1/2 -translate-y-1/2 z-10 
      className={`absolute ${positionClass} top-[76px] z-10  
              bg-white/80 hover:bg-white shadow-lg 
              w-10 h-10 rounded-full flex items-center justify-center
              transition-all duration-200 ${className}`}
      aria-label={ariaLabel}
    >
      <i className={`${iconClass} ${positionButtonClass} text-3xl text-gray-600`}></i>
    </button>
    
  );
}
