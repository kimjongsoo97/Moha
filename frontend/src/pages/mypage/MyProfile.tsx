import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieCard from '../../components/common/movieList/MovieCard';

export default function MyProfile() {
  const navigate = useNavigate();
  const location = useLocation();

  const userProfile = {
    profileImage: 'https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20warm%20smile%20and%20natural%20lighting%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=profile1&orientation=squarish',
    nickname: '영화광김씨',
    hashtags: ['#로맨스러버', '#스릴러매니아', '#한국영화파'],
    personalityComment: '감성적이고 스토리텔링을 중시하는 영화 감상자'
  };

  const ratingDistribution = [
    { stars: 5, count: 12, percentage: 40 },
    { stars: 4, count: 8, percentage: 27 },
    { stars: 3, count: 6, percentage: 20 },
    { stars: 2, count: 3, percentage: 10 },
    { stars: 1, count: 1, percentage: 3 }
  ];

  const genreData = [
    { genre: '로맨스', score: 90 },
    { genre: '드라마', score: 85 },
    { genre: '스릴러', score: 80 },
    { genre: '액션', score: 60 },
    { genre: '코미디', score: 70 },
    { genre: 'SF', score: 40 },
    { genre: '판타지', score: 50 }
  ];

  const bestGenres = genreData.filter(g => g.score >= 80).map(g => g.genre);
  const worstGenres = genreData.filter(g => g.score <= 50).map(g => g.genre);

  const favoriteMovies = [
    { id: '1', title: '인생은 아름다워', posterUrl: 'https://readdy.ai/api/search-image?query=movie%20poster%20life%20is%20beautiful&width=150&height=220&seq=1' },
    { id: '2', title: '쇼생크 탈출', posterUrl: 'https://readdy.ai/api/search-image?query=movie%20poster%20The%20Shawshank%20Redemption&width=150&height=220&seq=2' },
    { id: '3', title: '포레스트 검프', posterUrl: 'https://readdy.ai/api/search-image?query=movie%20poster%20Forrest%20Gump&width=150&height=220&seq=3' },
    { id: '4', title: '타이타닉', posterUrl: 'https://readdy.ai/api/search-image?query=movie%20poster%20Titanic&width=150&height=220&seq=4' },
    { id: '5', title: '기생충', posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=200&height=300&seq=weekly1&orientation=portrait' },
  ];

  // Spider Chart용 SVG 좌표 계산
  const createSpiderChartPath = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;
    
    let pathData = '';
    
    genreData.forEach((item, index) => {
      const angle = index * angleStep - Math.PI / 2; // -90도부터 시작
      const normalizedScore = item.score / 100;
      const x = centerX + Math.cos(angle) * radius * normalizedScore;
      const y = centerY + Math.sin(angle) * radius * normalizedScore;
      
      if (index === 0) {
        pathData += `M ${x} ${y}`;
      } else {
        pathData += ` L ${x} ${y}`;
      }
    });
    
    pathData += ' Z'; // 닫기
    return pathData;
  };

  // 격자선 생성
  const createGridLines = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;
    const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
    
    const lines = [];
    
    // 동심원
    gridLevels.forEach((level, levelIndex) => {
      let pathData = '';
      for (let i = 0; i <= genreData.length; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius * level;
        const y = centerY + Math.sin(angle) * radius * level;
        
        if (i === 0) {
          pathData += `M ${x} ${y}`;
        } else {
          pathData += ` L ${x} ${y}`;
        }
      }
      lines.push(
        <path
          key={`circle-${levelIndex}`}
          d={pathData}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      );
    });
    
    // 방사선
    genreData.forEach((_, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      lines.push(
        <line
          key={`line-${index}`}
          x1={centerX}
          y1={centerY}
          x2={x}
          y2={y}
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      );
    });
    
    return lines;
  };

  // 장르 라벨 위치 계산
  const getGenreLabels = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 95;
    const angleStep = (2 * Math.PI) / genreData.length;
    
    return genreData.map((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      
      return (
        <text
          key={item.genre}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-xs fill-gray-700"
        >
          {item.genre}
        </text>
      );
    });
  };

  const handleWishlist = () => {
    navigate('/mypage/wishlist');
  };

  const handleEditProfile = () => {
    navigate('/mypage/edit');
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const MovieSection = ({ title, movies }: { title: string; movies: any[] }) => (
    <div className="mt-8">
      <h3 className="text-lg font-bold mb-4 text-center">{title}</h3>
      <div className="hlist pb-2">
        <div className="flex space-x-3 pl-4 pr-4 overflow-x-auto">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterUrl={movie.posterUrl}
              onClick={() => handleMovieClick(movie.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 상단 버튼들 */}
        <div className="flex space-x-3 mb-6">
          <button
            onClick={handleWishlist}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer hover:bg-blue-700 transition-colors"
          >
            찜 목록 보러가기
          </button>
          <button
            onClick={handleEditProfile}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer hover:bg-gray-200 transition-colors"
          >
            내 정보 수정하기
          </button>
        </div>

        {/* 통합 프로필 카드 */}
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
        <MovieSection title="내가 좋아하는 영화" movies={favoriteMovies} />
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
