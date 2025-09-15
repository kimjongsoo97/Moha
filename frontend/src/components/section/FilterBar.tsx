import React from 'react';
import FilterButton from '../common/FilterButton';
import { useDragScroll } from '../../hooks/useDragScroll';

interface FilterBarProps {
  genres: string[];
  selectedGenres: string[];
  onGenreClick: (genre: string) => void;
  variant?: 'wrap' | 'scroll';
}

export default function FilterBar({
  genres,
  selectedGenres,
  onGenreClick,
  variant = 'wrap',
}: FilterBarProps) {
  // Scrollable variant (모바일용)
  if (variant === 'scroll') {
    const { ref: scrollRef, isDragging } = useDragScroll<HTMLDivElement>(); // &&& isDragging 유지

    return (
      <div className="relative border-b border-gray-100">
        {/* 좌우 그라디언트 */}
        <div className="absolute top-0 left-0 bottom-0 w-6 bg-gradient-to-r from-white pointer-events-none z-10" />
        <div className="absolute top-0 right-0 bottom-0 w-6 bg-gradient-to-l from-white pointer-events-none z-10" />

        <div ref={scrollRef} className="max-w-4xl mx-auto overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 flex-nowrap px-4 py-4">
            {genres.map((genre, idx) => (
              <div
                key={genre}
                className={`${idx === 0 ? 'pl-2' : ''} ${idx === genres.length - 1 ? 'pr-2' : ''}`}
              >
                <FilterButton
                  genre={genre}
                  isSelected={selectedGenres.includes(genre)}
                  onClick={() => onGenreClick(genre)}
                  isDragging={isDragging} // &&& 드래그 중 클릭 방지 등에 활용
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Wrap variant (PC용)
  return (
    <div className="border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {genres.map((genre) => (
            <FilterButton
              key={genre}
              genre={genre}
              isSelected={selectedGenres.includes(genre)}
              onClick={() => onGenreClick(genre)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
