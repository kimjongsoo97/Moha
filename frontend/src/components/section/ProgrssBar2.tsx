// frontend/src/components/section/ProgressBar.tsx

export interface ProgressBar2Props {
  /** 현재 진행 단계 (0부터 시작) */
  current: number;
  /** medium 구간 길이 (예: 5칸) */
  medium?: number;
  /** 전체 길이 (기본 12칸) */
  total?: number;
  /** 상단 숫자 카운터 표시 여부 */
  showCounter?: boolean;
  /** medium 구간 표시 여부 */
  showMedium?: boolean;
  /** 높이 Tailwind 클래스 */
  heightClass?: string;
}

export default function ProgressBar2({
  current,
  medium = 0,
  total = 12,
  showCounter = false,
  showMedium = false,
  heightClass = "h-2",
}: ProgressBar2Props) {
  // 현재까지 진행된 % (current는 0부터 → +1 없이 사용)
  const currentPercent = (current / total) * 100;
  // medium % (보여줄 때만)
  const mediumPercent = (medium / total) * 100;

  return (
    <div className="mb-6 w-full">
      {showCounter && (
        <div className="flex justify-end mb-2 text-sm text-gray-600">
          {current} / {total}
        </div>
      )}

      <div className={`relative w-full bg-gray-200 rounded-full ${heightClass}`}>
        {/* medium 구간(선택) */}
        {showMedium && medium > 0 && (
          <div
            className={`absolute left-0 top-0 h-full bg-gray-300 rounded-full`}
            style={{ width: `${mediumPercent}%` }}
          />
        )}

        {/* 현재 진행도 */}
        <div
          className={`absolute left-0 top-0 h-full bg-custom-red rounded-full transition-all duration-300`}
          style={{ width: `${currentPercent}%` }}
        />
      </div>
    </div>
  );
}
