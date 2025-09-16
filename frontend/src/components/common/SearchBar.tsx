import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  onClear?: () => void;
  isSearching?: boolean;
  placeholder?: string;
  className?: string;
}

export default function SearchBar({
  value,
  onChange,
  onSearch,
  onClear,
  isSearching = false,
  placeholder = '검색...',
  className = ''
}: SearchBarProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className={`relative ${className}`}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        className="w-full pl-10 pr-20 py-3 border border-custom-red rounded-lg text-md focus:outline-none"
      />
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center">
        <i className="ri-search-line text-custom-darkgray"></i>
      </div>
      {value && onClear && (
        <button
          onClick={onClear}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
        >
          <i className="ri-close-circle-fill text-custom-darkgray text-2xl"></i>
        </button>
      )}
      {/* <button
        onClick={onSearch}
        disabled={isSearching}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-custom-red text-white rounded-lg cursor-pointer hover:bg-custom-red-hover transition-colors disabled:opacity-50"
      >
        {isSearching ? (
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <i className="ri-search-line text-sm"></i>
        )}
      </button> */}
    </div>
  );
}
