// frontend/src/components/section/ProgressBar.tsx

import type { ProgressBarProps } from '../../types/movie/ProgressBar';

export default function ProgressBar({ current, total, showCounter = true }: ProgressBarProps) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="mb-6">
      {showCounter && (
        <div className="flex justify-end items-center mb-2">
          <span className="text-sm text-gray-600">
            {current + 1} / {total}
          </span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-custom-red h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}