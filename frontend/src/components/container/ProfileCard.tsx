import React from 'react';

interface ProfileCardProps {
  userProfile: {
    profileImage: string;
    nickname: string;
    hashtags: string[];
    personalityComment: string;
  };
  ratingDistribution: {
    stars: number;
    count: number;
    percentage: number;
  }[];
  genreData: {
    genre: string;
    score: number;
  }[];
  bestGenres: string[];
  worstGenres: string[];
  createSpiderChartPath: () => string;
  createGridLines: () => JSX.Element[];
  getGenreLabels: () => JSX.Element[];
}

export default function ProfileCard({
  userProfile,
  ratingDistribution,
  genreData,
  bestGenres,
  worstGenres,
  createSpiderChartPath,
  createGridLines,
  getGenreLabels, 
}: ProfileCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
      {/* 프로필 정보 */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
          <img 
            src={userProfile.profileImage}
            alt="프로필"
            className="w-full h-full object-cover object-top"
          />
        </div>
        
        <div className="flex-1">
          <h2 className="text-lg font-bold text-gray-900 mb-2">{userProfile.nickname}</h2>
          <div className="flex flex-wrap gap-1 mb-2">
            {userProfile.hashtags.map((tag, index) => (
              <span key={index} className="text-blue-600 text-xs bg-blue-50 px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <p className="text-gray-700 text-sm text-center mb-8">{userProfile.personalityComment}</p>

      {/* 구분선 */}
      <div className="border-t border-gray-200 mb-6"></div>

      {/* 별점 분포 */}
      <div className="mb-8">
        <h3 className="text-lg font-bold mb-4 text-center">내 평점 분포</h3>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          {ratingDistribution.map((item) => (
            <div key={item.stars} className="flex items-center mb-2 last:mb-0">
              <div className="flex items-center w-16">
                <span className="text-sm text-gray-700">{item.stars}</span>
                <div className="w-3 h-3 flex items-center justify-center ml-1">
                  <i className="ri-star-fill text-yellow-400 text-xs"></i>
                </div>
              </div>
              <div className="flex-1 mx-3">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
              <span className="text-sm text-gray-600 w-8">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 장르 선호도 - Spider Chart */}
      <div>
        <h3 className="text-lg font-bold mb-4 text-center">장르별 선호도</h3>
        <div className="bg-white rounded-lg p-4 border border-gray-200 flex flex-col items-center">
          {/* Spider Chart */}
          <svg width="240" height="240" className="mb-4">
            {/* 격자선 */}
            {createGridLines()}
            
            {/* 데이터 영역 */}
            <path
              d={createSpiderChartPath()}
              fill="rgba(59, 130, 246, 0.3)"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            
            {/* 데이터 포인트 */}
            {genreData.map((item, index) => {
              const centerX = 120;
              const centerY = 120;
              const radius = 80;
              const angleStep = (2 * Math.PI) / genreData.length;
              const angle = index * angleStep - Math.PI / 2;
              const normalizedScore = item.score / 100;
              const x = centerX + Math.cos(angle) * radius * normalizedScore;
              const y = centerY + Math.sin(angle) * radius * normalizedScore;
              
              return (
                <circle
                  key={item.genre}
                  cx={x}
                  cy={y}
                  r="3"
                  fill="#3b82f6"
                />
              );
            })}
            
            {/* 장르 라벨 */}
            {getGenreLabels()}
          </svg>
          
          <div className="flex justify-between text-sm w-full max-w-xs">
            <div>
              <span className="text-gray-600">최선호: </span>
              <span className="text-green-600 font-medium">{bestGenres.join(', ')}</span>
            </div>
            <div>
              <span className="text-gray-600">최약점: </span>
              <span className="text-red-600 font-medium">{worstGenres.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
