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
          ? 'bg-custom-tag text-custom-black border border-custom-red'
          : 'bg-custom-lightgray text-custom-black border border-lightgray hover:bg-gray-200'
      }`}
    >
      {genre}
    </button>
  );
}
