export default function ProfileSkeleton() {
  return (
    <div className="w-full rounded-lg py-6 mb-8 animate-pulse">
      {/* 1. 프로필 정보 */}
      <div className="border rounded-xl p-6 bg-white">
        <div className="flex items-center mb-6">
          {/* 프로필 이미지 */}
          <div className="w-20 h-20 bg-gray-200 rounded-full flex-shrink-0"></div>
          {/* 닉네임 & 레벨 */}
          <div className="ml-6 w-full">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-3 bg-gray-200 rounded w-full"></div>
          </div>
        </div>

        {/* 태그들 */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="h-5 bg-gray-200 rounded-full w-16"></div>
          <div className="h-5 bg-gray-200 rounded-full w-20"></div>
          <div className="h-5 bg-gray-200 rounded-full w-12"></div>
        </div>

        {/* 한줄평 */}
        <div className="h-16 bg-gray-100 rounded-lg p-3 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>

        {/* 구분선 */}
        <div className="border-t border-custom-lightgray my-6"></div>

        {/* 평점 분포 영역 */}
        <div className="mb-8">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="w-full px-4">
            <div className="flex items-end h-48 border-b-2 border-custom-lightgray justify-between w-full">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center h-full flex-1 mx-1">
                  <div className="relative w-full h-full flex items-end">
                    <div className="w-full bg-gray-200 rounded-t-md" style={{ height: `${Math.random() * 80 + 20}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-between max-w-md mx-auto mt-4 text-center px-4">
            <div className="w-1/3">
              <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
            </div>
            <div className="w-1/3">
              <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
            </div>
          </div>
        </div>

        {/* 장르 선호도 - Spider Chart */}
        <div>
          <div className="h-6 bg-gray-200 rounded w-1/3 pt-4 mb-4"></div>
          <div className="bg-white rounded-lg p-4 flex flex-col items-center">
            <div className="w-60 h-60 bg-gray-200 rounded-full mb-4"></div>
            <div className="flex justify-between w-full max-w-xs mx-auto text-center">
              <div className="w-1/3">
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
              </div>
              <div className="w-1/3">
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
