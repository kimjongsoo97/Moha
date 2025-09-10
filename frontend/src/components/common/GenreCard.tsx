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
export default function GenreCard({ title, genres, type, className = '' }: GenreCardProps) {
  const baseClasses = type === 'best' 
    ? 'bg-green-50 rounded-lg p-3' 
    : 'bg-red-50 rounded-lg p-3';
  
  const titleClasses = type === 'best'
    ? 'text-sm font-bold text-green-800 mb-2'
    : 'text-sm font-bold text-red-800 mb-2';
  
  const tagClasses = type === 'best'
    ? 'bg-green-200 text-green-800 px-2 py-1 rounded text-xs'
    : 'bg-red-200 text-red-800 px-2 py-1 rounded text-xs';

  return (
    <div className={`${baseClasses} ${className}`}>
      <h4 className={titleClasses}>{title}</h4>
      <div className="flex flex-wrap gap-1">
        {genres.map((genre, index) => (
          <span key={index} className={tagClasses}>
            {genre}
          </span>
        ))}
      </div>
    </div>
  );
}
