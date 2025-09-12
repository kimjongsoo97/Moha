import React from 'react';
import FilterButton from '../common/FilterButton';

interface FilterBarProps {
  genres: string[];
  selectedGenres: string[];
  onGenreClick: (genre: string) => void;
}

export default function FilterBar({ genres, selectedGenres, onGenreClick }: FilterBarProps) {
  return (
    <div className="border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {genres.map((genre) => (
            <FilterButton
              key={genre}
              genre={genre}
              isSelected={selectedGenres.includes(genre)}
              onClick={onGenreClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
