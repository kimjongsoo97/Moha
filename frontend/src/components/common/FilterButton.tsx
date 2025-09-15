import React from 'react';

interface FilterButtonProps {
  genre: string;
  isSelected: boolean;
  onClick: (genre: string) => void;
}

export default function FilterButton({ genre, isSelected, onClick }: FilterButtonProps) {
  return (
    <button
      onClick={() => onClick(genre)}
      className={`px-3 py-1 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors ${
        isSelected
          ? 'bg-blue-100 text-blue-700 border border-blue-200'
          : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
      }`}
    >
      {genre}
    </button>
  );
}
