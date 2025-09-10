// frontend/src/components/section/GenreSection.tsx

import GenreCard from '../common/GenreCard';

interface GenreSectionProps {
  bestGenres: string[];
  worstGenres: string[];
  className?: string;
}

/**
 * Best/Worst 장르를 함께 표시하는 섹션 컴포넌트
 * 
 * @description
 * Best 장르와 Worst 장르를 나란히 표시하는 섹션 컴포넌트입니다.
 * 
 * @param {string[]} bestGenres - Best 장르 배열
 * @param {string[]} worstGenres - Worst 장르 배열
 * @param {string} [className=''] - 추가 CSS 클래스명
 * @returns {JSX.Element} 장르 섹션 컴포넌트
 */
export default function GenreSection({ bestGenres, worstGenres, className = '' }: GenreSectionProps) {
  return (
    <div className={`grid grid-cols-2 gap-4 ${className}`}>
      <GenreCard
        title="Best 장르"
        genres={bestGenres}
        type="best"
      />
      <GenreCard
        title="Worst 장르"
        genres={worstGenres}
        type="worst"
      />
    </div>
  );
}
