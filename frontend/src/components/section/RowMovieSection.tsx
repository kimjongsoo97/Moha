// frontend/src/components/section/RowMovieSection.tsx

import { useRef } from 'react';
import RowMovieList from '../common/movieList/RowMovieList';
import RowMovieButton from '../common/movieList/RowMovieButton';

interface Movie {
  id: string;
  title: string;
  posterUrl: string;
}

interface RowMovieSectionProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movieId: string) => void;
  className?: string;
}

/**
 * 영화 리스트를 가로 스크롤로 보여주는 컴포넌트입니다.
 * 가로 스크롤 버튼을 사용해서 영화를 탐색할 수 있습니다.
 * @param {string} title - 섹션 제목
 * @param {Movie[]} movies - 영화 데이터 배열
 */
export default function RowMovieSection({ title, movies, onMovieClick, className = '' }: RowMovieSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`mb-8 ${className}`}>
      <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">{title}</h2>
      
      <div className="relative">
        {/* 좌측 스크롤 버튼 */}
        <RowMovieButton 
          direction="left" 
          onClick={scrollLeft} 
        />

        {/* 영화 리스트 */}
        <div ref={scrollContainerRef} className="overflow-x-auto scrollbar-hide px-12">
          <RowMovieList 
            movies={movies}
            onMovieClick={onMovieClick}
            className="w-max"
          />
        </div>

        {/* 우측 스크롤 버튼 */}
        <RowMovieButton 
          direction="right" 
          onClick={scrollRight} 
        />
      </div>
    </div>
  );
}
