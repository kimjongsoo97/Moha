import React from 'react';

interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export default function Checkbox({ id, label, checked, onChange, className = '' }: CheckboxProps) {
  return (
    <label htmlFor={id} className={`flex items-center cursor-pointer ${className}`}>
      <div className="relative"> {/* Positioning container */}
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        
        {/* The custom checkbox box */}
        <div className="w-5 h-5 bg-navbar border-2 border-custom-lightgray rounded peer-checked:bg-custom-tag peer-checked:border-custom-tag"></div>

        {/* The checkmark icon container, positioned on top */}
        <div className="absolute top-0 left-0 w-5 h-5 hidden peer-checked:block">
          <svg
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-custom-red"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      </div>

      <span className="ml-3 text-sm text-gray-700">
        {label}
      </span>
    </label>
  );
}
