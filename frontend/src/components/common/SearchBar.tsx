import React from 'react';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearSearch: () => void;
}

export default function SearchBar({ searchQuery, setSearchQuery, clearSearch }: SearchBarProps) {
  return (
    <div className="bg-white z-40 mt-4">
      <div className="max-w-lg mx-auto px-4 py-3">
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="영화 제목을 검색해보세요"
            className="w-full pl-10 pr-10 py-3 border border-custom-red rounded-lg text-md focus:outline-none "
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center">
            <i className="ri-search-line text-custom-darkgray"></i>
          </div>
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
            >
              <i className="ri-close-line text-gray-400"></i>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
