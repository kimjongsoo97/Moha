// frontend/src/components/common/GenreCard.tsx

interface GenreCardProps {
  title: string;
  genres: string[];
  type: 'best' | 'worst';
  className?: string;
}

/**
 * 장르 정보를 표시하는 카드 컴포넌트
 * 
 * @description
 * Best/Worst 장르를 표시하는 카드 컴포넌트입니다.
 * 
 * @param {string} title - 카드 제목
 * @param {string[]} genres - 장르 배열
 * @param {'best' | 'worst'} type - 카드 타입 (스타일링 구분용)
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 장르 카드 컴포넌트
 */
export default function GenreCard({
  title,
  genres,
  type,
  className = '',
}: GenreCardProps) {
  const titleClasses =
    type === 'best'
      ? 'text-sm font-bold text-center text-custom-red mb-2'
      : 'text-sm font-bold text-center text-custom-darkgray mb-2';

  const tagClasses = 'text-custom-black text-center px-2 py-1 rounded text-xs';

  return (
    <div className={`rounded-lg p-3 ${className}`}>
      <h4 className={titleClasses}>{title}</h4>
      <div className="flex flex-wrap gap-1 justify-center">
        {genres.length ? (
          genres.map((genre) => (
            <span key={genre} className={tagClasses}>
              {genre}
            </span>
          ))
        ) : (
          <span className="text-gray-400 text-xs">장르 없음</span>
        )}
      </div>
    </div>
  );
}