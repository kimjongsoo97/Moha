export default function ColMovieListSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div className="max-w-3xl mx-auto" aria-busy>
      <div className="divide-y divide-gray-100">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex p-4 border-b border-gray-100 bg-white animate-pulse">
            {/* 포스터 영역 */}
            <div className="w-16 h-24 bg-gray-200 rounded-lg flex-shrink-0" />

            {/* 본문 */}
            <div className="flex-1 ml-3 mt-1 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                {/* 타이틀/메타 */}
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-24" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
