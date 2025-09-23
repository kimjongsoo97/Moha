export default function MovieDetailSkeleton() {
  return (
    <div className="min-h-screen bg-white w-full animate-pulse">
      {/* 포스터 영역 */}
      <div className="relative mx-auto">
        <div className="relative w-full bg-gray-200 overflow-hidden aspect-[2/3]">
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div aria-label="로딩 중" className="w-12 h-12 rounded-full border-4 border-gray-300 border-t-custom-red animate-spin animate-pulse" />
          </div>
        </div>
        {/* 북마크 자리 */}
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30" />
        {/* 포스터 하단 그라데이션 오버레이 영역 */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <div className="h-3 w-28 bg-white/40 rounded mb-2" />
          <div className="h-6 w-48 bg-white/70 rounded mb-3" />
          {/* 장르 칩 */}
          <div className="flex gap-2 mb-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-6 w-14 bg-custom-red/70 rounded-full" />
            ))}
          </div>
          {/* 메타 텍스트 두 줄 */}
          <div className="h-3 w-40 bg-white/50 rounded mb-1" />
          <div className="h-3 w-32 bg-white/40 rounded" />
        </div>
      </div>

      {/* 본문 */}
      <div className="mx-auto px-4 py-6 w-full max-w-2xl">
        {/* 별점 */}
        <div className="mb-6 text-center">
          <div className="h-5 w-40 bg-gray-200 rounded mb-3 mx-auto" />
          <div className="flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-8 h-8 rounded bg-gray-200" />
            ))}
          </div>
        </div>

        <hr />

        {/* 감독 */}
        <div className="mt-6 mb-6">
          <div className="h-5 w-16 bg-gray-200 rounded mb-3" />
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded w-64" />
            <div className="h-3 bg-gray-200 rounded w-40" />
          </div>
        </div>

        <hr />

        {/* 줄거리 */}
        <div className="mt-6 mb-6">
          <div className="h-5 w-16 bg-gray-200 rounded mb-3" />
          <div className="space-y-2">
            <div className="h-3 bg-gray-200 rounded w-full" />
            <div className="h-3 bg-gray-200 rounded w-[90%]" />
            <div className="h-3 bg-gray-200 rounded w-[80%]" />
            <div className="h-3 bg-gray-200 rounded w-[70%]" />
          </div>
          <div className="h-6 w-20 bg-gray-200 rounded mt-4 mx-auto" />
        </div>

        <hr className="my-8 border-gray-300" />

        {/* 비슷한 영화 가로 스크롤 스켈레톤 */}
        <div>
          <div className="h-5 w-24 bg-gray-200 rounded mb-3" />
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex-shrink-0">
                <div className="w-24 h-36 bg-gray-200 rounded-md" />
                <div className="h-3 w-20 bg-gray-200 rounded mt-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
