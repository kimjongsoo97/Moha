// frontend/src/pages/matching/MatchingProfile.tsx

import { useState, useEffect, type ReactElement } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieCard from '../../components/common/movieList/MovieCard';
import ProfileCard from '../../components/container/ProfileCard';

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  hashtags: string[];
  personalityComment: string;
}

/**
 * 친구 프로필 페이지입니다.
 * MyProfile.tsx와 동일한 형식으로 친구의 프로필 정보를 표시합니다.
 * ProfileCard.tsx
 * MovieCard.tsx
 */
export default function MatchingProfile() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // URL에서 사용자 이메일 읽기
  const searchParams = new URLSearchParams(location.search);
  const userEmail = searchParams.get('user');
  
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // TODO : 목업 데이터 -> 백엔드 API 호출 데이터로 변경
  const mockUsers: { [key: string]: UserProfile } = {
    'test@example.com': {
      nickname: '영화마니아박씨',
      email: 'test@example.com',
      profileImage: 'https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20bright%20smile%20and%20casual%20clothing%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend1&orientation=squarish',
      hashtags: ['#액션러버', '#코미디팬', '#해외영화선호'],
      personalityComment: '액션과 코미디를 사랑하는 활발한 영화 감상자'
    },
    'friend@example.com': {
      nickname: '시네마틱이',
      email: 'friend@example.com',
      profileImage: 'https://readdy.ai/api/search-image?query=cheerful%20young%20korean%20person%20profile%20photo%20with%20warm%20expression%20and%20modern%20style%2C%20professional%20headshot%20with%20clean%20background%20for%20social%20media%20avatar&width=150&height=150&seq=friend2&orientation=squarish',
      hashtags: ['#인디영화', '#다큐멘터리', '#예술영화'],
      personalityComment: '예술적이고 깊이 있는 영화를 선호하는 감성파'
    }
  };

  // 사용자 프로필 데이터 로드
  useEffect(() => {
    if (userEmail) {
      // 실제로는 API 호출
      setTimeout(() => {
        const user = mockUsers[userEmail];
        if (user) {
          setUserProfile(user);
        }
        setLoading(false);
      }, 500);
    } else {
      setLoading(false);
    }
  }, [userEmail]);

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

  // 격자선 생성
  const createGridLines = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;
    const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
    
    const lines: ReactElement[] = [];
    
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

  const handleMovieClick = (movieId: string) => navigate(`/movie/${movieId}`);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-white pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">프로필을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-white pb-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">사용자를 찾을 수 없습니다</p>
          <button
            onClick={() => navigate('/matching')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            검색으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 뒤로가기 버튼 */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/matching')}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <i className="ri-arrow-left-line mr-2"></i>
            검색으로 돌아가기
          </button>
        </div>

        {/* 통합 프로필 카드 */}
        <ProfileCard
          userProfile={userProfile}
          ratingDistribution={ratingDistribution}
          genreData={genreData}
          bestGenres={bestGenres}
          worstGenres={worstGenres}
          createSpiderChartPath={createSpiderChartPath}
          createGridLines={createGridLines}
          getGenreLabels={getGenreLabels}
        />

        {/* 친구가 좋아하는 영화 리스트 */}
        <MovieSection title="친구가 좋아하는 영화" movies={favoriteMovies} />
      </div>

        {/* Matching Button - Floating */}
        <div className="fixed bottom-24 right-4 z-40">
          <button 
            onClick={() => {
              // TODO :현재 사용자 이메일 (실제로는 로그인된 사용자 정보에서 가져와야 함)
              const currentUserEmail = 'test@example.com';
              const targetUserEmail = 'friend@example.com';
              navigate(`/matching/result?user1=${currentUserEmail}&user2=${targetUserEmail}`);
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors font-medium"
          >
            궁합 보기
          </button>
        </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}