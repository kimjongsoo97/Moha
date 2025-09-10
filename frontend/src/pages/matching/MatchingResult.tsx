// frontend/src/pages/matching/MatchingResult.tsx

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { type ReactElement } from 'react';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieCard from '../../components/common/movieList/MovieCard';

/**
 * 친구와 궁합을 보는 결과 페이지입니다.
 * 
 * @description
 * 친구와 궁합을 보는 결과를 표시하는 페이지입니다.
 */
export default function CompatibilityResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const friendData = location.state?.friend;

  const [adultFilterForeign, setAdultFilterForeign] = useState(false);
  const [adultFilterKorean, setAdultFilterKorean] = useState(false);
  const [adultFilterTogether, setAdultFilterTogether] = useState(false);

  if (!friendData) {
    navigate('/compatibility');
    return null;
  }

  const userGenreData = [
    { genre: '액션', score: 90 },
    { genre: '코미디', score: 75 },
    { genre: 'SF', score: 85 },
    { genre: '어드벤처', score: 80 },
    { genre: '드라마', score: 65 },
    { genre: '로맨스', score: 40 },
    { genre: '스릴러', score: 70 }
  ];

  const friendGenreData = [
    { genre: '액션', score: 95 },
    { genre: '코미디', score: 85 },
    { genre: 'SF', score: 80 },
    { genre: '어드벤처', score: 90 },
    { genre: '드라마', score: 60 },
    { genre: '로맨스', score: 45 },
    { genre: '스릴러', score: 70 }
  ];

  const bestGenres = ['액션', '코미디', 'SF'];
  const worstGenres = ['로맨스'];

  const foreignMovies = [
    { id: '20', title: '가디언즈 오브 갤럭시', posterUrl: 'https://readdy.ai/api/search-image?query=Guardians%20of%20the%20Galaxy%20superhero%20space%20adventure%20movie%20poster%20with%20colorful%20cosmic%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20space%20team%20themes&width=200&height=300&seq=foreign1&orientation=portrait' },
    { id: '21', title: '킹스맨', posterUrl: 'https://readdy.ai/api/search-image?query=Kingsman%20action%20spy%20comedy%20movie%20poster%20with%20elegant%20British%20background%20showcasing%20stylish%20movie%20poster%20design%20with%20secret%20agent%20themes&width=200&height=300&seq=foreign2&orientation=portrait' },
    { id: '22', title: '앤트맨', posterUrl: 'https://readdy.ai/api/search-image?query=Ant-Man%20superhero%20comedy%20movie%20poster%20with%20microscopic%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20size-changing%20hero%20themes&width=200&height=300&seq=foreign3&orientation=portrait' },
    { id: '23', title: '아이언맨', posterUrl: 'https://readdy.ai/api/search-image?query=Iron%20Man%20superhero%20movie%20poster%20with%20metallic%20tech%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20high-tech%20armor%20themes&width=200&height=300&seq=foreign4&orientation=portrait' },
    { id: '24', title: '데드풀', posterUrl: 'https://readdy.ai/api/search-image?query=Deadpool%20superhero%20comedy%20movie%20poster%20with%20comic%20book%20background%20showcasing%20irreverent%20movie%20poster%20design%20with%20anti-hero%20themes&width=200&height=300&seq=foreign5&orientation=portrait' },
    { id: '25', title: '스파이더맨', posterUrl: 'https://readdy.ai/api/search-image?query=Spider-Man%20superhero%20movie%20poster%20with%20urban%20cityscape%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20web-slinging%20hero%20themes&width=200&height=300&seq=foreign6&orientation=portrait' },
    { id: '26', title: '토르', posterUrl: 'https://readdy.ai/api/search-image?query=Thor%20superhero%20movie%20poster%20with%20mythological%20Asgard%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20Norse%20god%20themes&width=200&height=300&seq=foreign7&orientation=portrait' },
    { id: '27', title: '캡틴 아메리카', posterUrl: 'https://readdy.ai/api/search-image?query=Captain%20America%20superhero%20movie%20poster%20with%20patriotic%20shield%20background%20showcasing%20Marvel%20movie%20poster%20design%20with%20heroic%20American%20themes&width=200&height=300&seq=foreign8&orientation=portrait' }
  ];

  const koreanMovies = [
    { id: '30', title: '기생충', posterUrl: 'https://readdy.ai/api/search-image?query=Parasite%20Korean%20thriller%20drama%20movie%20poster%20with%20dark%20urban%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20class%20conflict%20themes&width=200&height=300&seq=korean1&orientation=portrait' },
    { id: '31', title: '극한직업', posterUrl: 'https://readdy.ai/api/search-image?query=Extreme%20Job%20Korean%20action%20comedy%20movie%20poster%20with%20food%20and%20action%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20undercover%20cop%20themes&width=200&height=300&seq=korean2&orientation=portrait' },
    { id: '32', title: '신과함께', posterUrl: 'https://readdy.ai/api/search-image?query=Along%20with%20the%20Gods%20Korean%20fantasy%20drama%20movie%20poster%20with%20afterlife%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20mythology%20themes&width=200&height=300&seq=korean3&orientation=portrait' },
    { id: '33', title: '부산행', posterUrl: 'https://readdy.ai/api/search-image?query=Train%20to%20Busan%20Korean%20zombie%20thriller%20movie%20poster%20with%20dark%20apocalyptic%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20zombie%20horror%20themes&width=200&height=300&seq=korean4&orientation=portrait' },
    { id: '34', title: '명량', posterUrl: 'https://readdy.ai/api/search-image?query=The%20Admiral%20Korean%20historical%20war%20movie%20poster%20with%20naval%20battle%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20epic%20war%20themes&width=200&height=300&seq=korean5&orientation=portrait' },
    { id: '35', title: '베테랑', posterUrl: 'https://readdy.ai/api/search-image?query=Veteran%20Korean%20action%20crime%20movie%20poster%20with%20gritty%20urban%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20cop%20action%20themes&width=200&height=300&seq=korean6&orientation=portrait' },
    { id: '36', title: '암살', posterUrl: 'https://readdy.ai/api/search-image?query=Assassination%20Korean%20historical%20action%20movie%20poster%20with%20independence%20movement%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20resistance%20themes&width=200&height=300&seq=korean7&orientation=portrait' },
    { id: '37', title: '국제시장', posterUrl: 'https://readdy.ai/api/search-image?query=Ode%20to%20My%20Father%20Korean%20family%20drama%20movie%20poster%20with%20nostalgic%20historical%20background%20showcasing%20Korean%20movie%20poster%20design%20with%20family%20saga%20themes&width=200&height=300&seq=korean8&orientation=portrait' }
  ];

  const togetherMovies = [
    { id: '40', title: '어벤져스', posterUrl: 'https://readdy.ai/api/search-image?query=Avengers%20superhero%20action%20movie%20poster%20with%20dramatic%20heroic%20background%20showcasing%20epic%20movie%20poster%20design%20with%20superhero%20team%20composition&width=200&height=300&seq=together1&orientation=portrait' },
    { id: '41', title: '토이 스토리', posterUrl: 'https://readdy.ai/api/search-image?query=Toy%20Story%20animated%20movie%20poster%20with%20colorful%20playroom%20background%20showcasing%20Pixar%20movie%20poster%20design%20with%20toy%20adventure%20themes&width=200&height=300&seq=together2&orientation=portrait' },
    { id: '42', title: '겨울왕국', posterUrl: 'https://readdy.ai/api/search-image?query=Frozen%20animated%20movie%20poster%20with%20magical%20winter%20background%20showcasing%20Disney%20movie%20poster%20design%20with%20ice%20and%20snow%20themes&width=200&height=300&seq=together3&orientation=portrait' },
    { id: '43', title: '인셉션', posterUrl: 'https://readdy.ai/api/search-image?query=Inception%20sci-fi%20thriller%20movie%20poster%20with%20dream-like%20surreal%20background%20showcasing%20complex%20movie%20poster%20design%20with%20mind-bending%20themes&width=200&height=300&seq=together4&orientation=portrait' },
    { id: '44', title: '다크 나이트', posterUrl: 'https://readdy.ai/api/search-image?query=The%20Dark%20Knight%20superhero%20crime%20movie%20poster%20with%20dark%20Gotham%20background%20showcasing%20Batman%20movie%20poster%20design%20with%20vigilante%20themes&width=200&height=300&seq=together5&orientation=portrait' },
    { id: '45', title: '포레스트 검프', posterUrl: 'https://readdy.ai/api/search-image?query=Forrest%20Gump%20drama%20movie%20poster%20with%20American%20historical%20background%20showcasing%20heartwarming%20movie%20poster%20design%20with%20life%20journey%20themes&width=200&height=300&seq=together6&orientation=portrait' },
    { id: '46', title: '라라랜드', posterUrl: 'https://readdy.ai/api/search-image?query=La%20La%20Land%20musical%20romance%20movie%20poster%20with%20dreamy%20Los%20Angeles%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20jazz%20and%20dance%20themes&width=200&height=300&seq=together7&orientation=portrait' },
    { id: '47', title: '인터스텔라', posterUrl: 'https://readdy.ai/api/search-image?query=Interstellar%20sci-fi%20space%20movie%20poster%20with%20cosmic%20galaxy%20background%20showcasing%20epic%20movie%20poster%20design%20with%20space%20exploration%20themes&width=200&height=300&seq=together8&orientation=portrait' }
  ];

  // Spider Chart 생성 함수
  const createSpiderChartPath = (genreData: any[], color: string) => {
    const centerX = 100;
    const centerY = 100;
    const radius = 60;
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
    const centerX = 100;
    const centerY = 100;
    const radius = 60;
    const angleStep = (2 * Math.PI) / userGenreData.length;
    const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
    
    const lines: ReactElement[] = [];
    
    gridLevels.forEach((level, levelIndex) => {
      let pathData = '';
      for (let i = 0; i <= userGenreData.length; i++) {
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
    
    userGenreData.forEach((_, index) => {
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
    const centerX = 100;
    const centerY = 100;
    const radius = 75;
    const angleStep = (2 * Math.PI) / userGenreData.length;
    
    return userGenreData.map((item, index) => {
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

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const handleShareCompatibility = () => {
    // 궁합 공유 기능 구현
    alert('궁합 결과를 공유했습니다!');
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 뒤로가기 버튼 */}
        <div className="flex justify-start mb-4">
          <button
            onClick={handleBackClick}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
          >
            <i className="ri-arrow-left-line text-gray-700"></i>
          </button>
        </div>

        {/* 궁합 결과 카드 */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900 text-center mb-6">
            {friendData.nickname}님과의 궁합
          </h1>

          {/* 섹션 1: 너와 나의 거리 */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">너와 나의 거리</h3>
            <div className="w-full h-32 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded-lg mb-3 overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=Two%20people%20connecting%20across%20distance%20with%20movie%20reels%20and%20film%20strips%20bridging%20the%20gap%2C%20showing%20friendship%20and%20shared%20movie%20interests%20with%20warm%20colorful%20background%20representing%20compatibility%20and%20connection&width=400&height=128&seq=distance_visual&orientation=landscape"
                alt="너와 나의 거리"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="text-center text-gray-700 text-sm">
              영화 취향이 78% 일치해요! 함께 볼 영화가 많을 것 같아요 🎬
            </p>
          </div>

          {/* 구분선 */}
          <div className="border-t border-gray-200 mb-6"></div>

          {/* 섹션 2: 장르 분포 */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">장르 분포</h3>
            
            {/* Spider Chart */}
            <div className="flex justify-center mb-4">
              <svg width="200" height="200">
                {createGridLines()}
                
                {/* 친구 데이터 (뒤에 그려서 겹침 효과) */}
                <path
                  d={createSpiderChartPath(friendGenreData, '#f59e0b')}
                  fill="rgba(245, 158, 11, 0.2)"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
                
                {/* 내 데이터 (앞에 그려서 겹침 효과) */}
                <path
                  d={createSpiderChartPath(userGenreData, '#3b82f6')}
                  fill="rgba(59, 130, 246, 0.2)"
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
                
                {getGenreLabels()}
              </svg>
            </div>

            {/* 범례 */}
            <div className="flex justify-center space-x-6 mb-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-sm text-gray-700">나</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-amber-500 rounded-full mr-2"></div>
                <span className="text-sm text-gray-700">{friendData.nickname}</span>
              </div>
            </div>

            {/* Best/Worst 장르 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-3">
                <h4 className="text-sm font-bold text-green-800 mb-2">Best 장르</h4>
                <div className="flex flex-wrap gap-1">
                  {bestGenres.map((genre, index) => (
                    <span key={index} className="bg-green-200 text-green-800 px-2 py-1 rounded text-xs">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-red-50 rounded-lg p-3">
                <h4 className="text-sm font-bold text-red-800 mb-2">Worst 장르</h4>
                <div className="flex flex-wrap gap-1">
                  {worstGenres.map((genre, index) => (
                    <span key={index} className="bg-red-200 text-red-800 px-2 py-1 rounded text-xs">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 궁합 공유하기 버튼 */}
          <button
            onClick={handleShareCompatibility}
            className="w-full bg-pink-600 text-white py-3 rounded-lg font-bold cursor-pointer hover:bg-pink-700 transition-colors"
          >
            궁합 공유하기
          </button>
        </div>

        {/* 함께 볼 영화 추천 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">함께 볼 영화 추천</h2>
          
          {/* 해외 영화 */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-bold text-gray-900">해외 영화</h3>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">성인영화 필터링</span>
                <button
                  onClick={() => setAdultFilterForeign(!adultFilterForeign)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    adultFilterForeign ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      adultFilterForeign ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="hlist pb-2">
              <div className="flex space-x-3 px-1" style={{ width: 'fit-content', minWidth: '100%' }}>
                {foreignMovies.map((movie) => (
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

          {/* 국내 영화 */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-bold text-gray-900">국내 영화</h3>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">성인영화 필터링</span>
                <button
                  onClick={() => setAdultFilterKorean(!adultFilterKorean)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    adultFilterKorean ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      adultFilterKorean ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="hlist pb-2">
              <div className="flex space-x-3 px-1" style={{ width: 'fit-content', minWidth: '100%' }}>
                {koreanMovies.map((movie) => (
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

          {/* 함께 본 재미있는 영화 */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-bold text-gray-900">함께 본 재미있는 영화</h3>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">성인영화 필터링</span>
                <button
                  onClick={() => setAdultFilterTogether(!adultFilterTogether)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    adultFilterTogether ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      adultFilterTogether ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="hlist pb-2">
              <div className="flex space-x-3 px-1" style={{ width: 'fit-content', minWidth: '100%' }}>
                {togetherMovies.map((movie) => (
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
