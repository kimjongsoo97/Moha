import React from 'react';

interface FilterButtonProps {
  genre: string;
  isSelected: boolean;
  onClick: (genre: string) => void;
  isDragging?: boolean; // Add isDragging prop
}

export default function FilterButton({ genre, isSelected, onClick, isDragging = false }: FilterButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        if (!isDragging) {
          onClick(genre);
        }
      }}
      className={`px-3 py-1 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors ${
        isSelected
          ? 'bg-custom-red text-white border border-custom-red'
          : 'bg-custom-lightgray text-custom-black border border-lightgray hover:bg-gray-200'
      }`}
    >
      {genre}
    </button>
  );
}
