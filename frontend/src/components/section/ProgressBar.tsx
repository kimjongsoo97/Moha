// frontend/src/components/section/ProgressBar.tsx

import type { ProgressBarProps } from "../../types/movie/ProgressBar";

interface ProgressProps extends ProgressBarProps {
  showNumbers?: boolean; // ### 숫자 표시 여부 추가
  heightClass?: string;
}

export default function ProgressBar({
  current,
  total,
  showNumbers = true,
  heightClass = "h-2",
}: ProgressProps) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="mb-6">
      {showNumbers && ( // ### true일 때만 숫자 표시
        <div className="flex justify-end items-center mb-2">
          <span className="text-sm text-gray-600">
            {current + 1} / {total}
          </span>
        </div>
      )}
       <div className={`w-full bg-gray-200 rounded-full ${heightClass}`}>
      {showCounter && (
        <div className="flex justify-end items-center mb-2">
          <span className="text-sm text-gray-600">
            {current + 1} / {total}
          </span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`bg-custom-red rounded-full transition-all duration-300 ${heightClass}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
