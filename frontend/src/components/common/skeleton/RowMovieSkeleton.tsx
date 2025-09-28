interface RowMovieSkeletonProps {
  count?: number;
  showTitle?: boolean;
  title?: string;
}

export default function RowMovieSkeleton({ count = 5, showTitle = true, title }: RowMovieSkeletonProps) {
  return (
    <div className="mb-8" aria-busy>
      {showTitle &&
        (title ? (
          <h2 className="text-xl font-bold text-custom-black mb-4 px-2">{title}</h2>
        ) : (
          <div className="h-7 w-48 rounded bg-gray-200 mb-4 px-2 animate-pulse" />
        ))}
      <div className="relative">
        <div className="overflow-x-auto scrollbar-hide px-2">
          <div className="flex space-x-4 w-max animate-pulse">
            {Array.from({ length: count }).map((_, index) => (
              <div key={index} className="flex-shrink-0 w-32">
                {/* 포스터 영역 */}
                <div className="relative bg-gray-200 aspect-[2/3] rounded-lg" />

                {/* 텍스트 영역 */}
                <div className="mt-2">
                  <div className="h-4 w-3/4 rounded bg-gray-200" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
