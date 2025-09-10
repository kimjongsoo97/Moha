// frontend/src/components/common/movieList/RowMovieButton.tsx

interface RowMovieButtonProps {
  direction: 'left' | 'right';
  onClick: () => void;
  className?: string;
}

export default function RowMovieButton({ direction, onClick, className = '' }: RowMovieButtonProps) {
  const isLeft = direction === 'left';
  const positionClass = isLeft ? 'left-2' : 'right-2';
  const iconClass = isLeft ? 'ri-arrow-left-s-line' : 'ri-arrow-right-s-line';
  const ariaLabel = isLeft ? '왼쪽으로 스크롤' : '오른쪽으로 스크롤';

  return (
    <button
      onClick={onClick}
      className={`absolute ${positionClass} top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-2 transition-all duration-200 ${className}`}
      aria-label={ariaLabel}
    >
      <i className={`${iconClass} text-2xl text-gray-600`}></i>
    </button>
  );
}
