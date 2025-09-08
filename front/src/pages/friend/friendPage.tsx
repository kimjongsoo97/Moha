import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieCard from '../../components/common/movieList/MovieCard';

export default function FriendProfilePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const friendData = location.state?.user;

  // 친구가 없을 경우 친구와 궁합보기 페이지로 리디렉션
  if (!friendData) {
    navigate('/compatibility');
    return null;
  }

  const favoriteMovies = [
    { id: '10', title: '어벤져스', posterUrl: 'https://readdy.ai/api/search-image?query=Avengers%20superhero%20action%20movie%20poster%20with%20dramatic%20heroic%20background%20showcasing%20epic%20movie%20poster%20design%20with%20superhero%20team%20composition&width=200&height=300&seq=friend_fav1&orientation=portrait' },
    { id: '11', title: '백 투 더 퓨처', posterUrl: 'https://readdy.ai/api/search-image?query=Back%20to%20the%20Future%20sci-fi%20comedy%20movie%20poster%20with%20time%20travel%20background%20showcasing%20classic%20movie%20poster%20design%20with%20adventure%20themes&width=200&height=300&seq=friend_fav2&orientation=portrait' },
    { id: '12', title: '겨울왕국', posterUrl: 'https://readdy.ai/api/search-image?query=Frozen%20animated%20movie%20poster%20with%20magical%20winter%20background%20showcasing%20Disney%20movie%20poster%20design%20with%20ice%20and%20snow%20themes&width=200&height=300&seq=friend_fav3&orientation=portrait' },
    { id: '13', title: '존 윅', posterUrl: 'https://readdy.ai/api/search-image?query=John%20Wick%20action%20thriller%20movie%20poster%20with%20dark%20urban%20background%20showcasing%20intense%20movie%20poster%20design%20with%20action%20hero%20themes&width=200&height=300&seq=friend_fav4&orientation=portrait' },
    { id: '14', title: '토이 스토리', posterUrl: 'https://readdy.ai/api/search-image?query=Toy%20Story%20animated%20movie%20poster%20with%20colorful%20playroom%20background%20showcasing%20Pixar%20movie%20poster%20design%20with%20toy%20adventure%20themes&width=200&height=300&seq=friend_fav5&orientation=portrait' },
    { id: '15', title: '인셉션', posterUrl: 'https://readdy.ai/api/search-image?query=Inception%20sci-fi%20thriller%20movie%20poster%20with%20dream-like%20surreal%20background%20showcasing%20complex%20movie%20poster%20design%20with%20mind-bending%20themes&width=200&height=300&seq=friend_fav6&orientation=portrait' }
  ];

  const ratingDistribution = [
    { stars: 5, count: 15, percentage: 45 },
    { stars: 4, count: 10, percentage: 30 },
    { stars: 3, count: 5, percentage: 15 },
    { stars: 2, count: 2, percentage: 6 },
    { stars: 1, count: 1, percentage: 4 }
  ];

  const genreData = [
    { genre: '액션', score: 95 },
    { genre: '코미디', score: 85 },
    { genre: 'SF', score: 80 },
    { genre: '어드벤처', score: 90 },
    { genre: '드라마', score: 60 },
    { genre: '로맨스', score: 45 },
    { genre: '스릴러', score: 70 }
  ];

  const bestGenres = genreData.filter(g => g.score >= 80).map(g => g.genre);
  const worstGenres = genreData.filter(g => g.score <= 50).map(g => g.genre);

  // Spider Chart용 SVG 좌표 계산
  const createSpiderChartPath = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;
    
    let pathData = '';
    
    genreData.forEach((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const normalizedScore = item.score / 100;
      const x = centerX + Math.cos(angle) * radius * normalizedScore;
      const y = centerY + Math.sin(angle) * radius * normalizedScore;
      
      if (index === 0) {
        pathData += `M ${x} ${y}`;
      } else {
        pathData += ` L ${x} ${y}`;
      }
    });
    
    pathData += ' Z';
    return pathData;
  };

  const createGridLines = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;
    const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
    
    const lines = [];
    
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

  const handleBackClick = () => {
    navigate('/compatibility');
  };

  const handleCompatibilityClick = () => {
    navigate('/compatibility/result', { state: { friend: friendData } });
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 뒤로가기 버튼 - 좌측 상단 */}
        <div className="flex justify-start mb-4">
          <button
            onClick={handleBackClick}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
          >
            <i className="ri-arrow-left-line text-gray-700"></i>
          </button>
        </div>

        {/* 통합 프로필 카드 */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
          {/* 프로필 정보 */}
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
              <img 
                src={friendData.profileImage}
                alt="프로필"
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900 mb-2">{friendData.nickname}</h2>
              <div className="flex flex-wrap gap-1 mb-2">
                {friendData.hashtags.map((tag: string, index: number) => (
                  <span key={index} className="text-blue-600 text-xs bg-blue-50 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <p className="text-gray-700 text-sm text-center mb-8">액션과 코미디를 사랑하는 열정적인 영화 감상자</p>

          {/* 구분선 */}
          <div className="border-t border-gray-200 mb-6"></div>

          {/* 별점 분포 */}
          <div className="mb-8">
            <h3 className="text-lg font-bold mb-4 text-center">{friendData.nickname}님의 평점 분포</h3>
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
                        className="bg-green-600 h-2 rounded-full"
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
              <svg width="240" height="240" className="mb-4">
                {createGridLines()}
                
                <path
                  d={createSpiderChartPath()}
                  fill="rgba(34, 197, 94, 0.3)"
                  stroke="#22c55e"
                  strokeWidth="2"
                />
                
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
                      fill="#22c55e"
                    />
                  );
                })}
                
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

        {/* 좋아하는 영화 */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4 text-center">{friendData.nickname}님이 좋아하는 영화</h3>
          <div className="hlist pb-2">
            <div className="flex space-x-3 pl-4 pr-4 md:pl-[calc((100%-640px)/2)] md:pr-[calc((100%-640px)/2)] lg:pl-[calc((100%-800px)/2)] lg:pr-[calc((100%-800px)/2)]">
              {favoriteMovies.map((movie) => (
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

        {/* 궁합 보러가기 버튼 */}
        <div className="fixed bottom-20 left-0 right-0 px-4">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={handleCompatibilityClick}
              className="w-full bg-pink-600 text-white py-4 rounded-lg font-bold text-lg cursor-pointer hover:bg-pink-700 transition-colors shadow-lg"
            >
              {friendData.nickname} 님과의 궁합 보러가기
            </button>
          </div>
        </div>
      </div>

      <Footer />
      <BottomNavigation 
        currentPath="/compatibility" 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
