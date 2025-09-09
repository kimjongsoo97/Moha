import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieCard from '../../components/common/movieList/MovieCard';

export default function Recommend() {
  const navigate = useNavigate();
  const location = useLocation();
  const [inputValue, setInputValue] = useState('');
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [foreignMovieFilter, setForeignMovieFilter] = useState(false);
  const [domesticMovieFilter, setDomesticMovieFilter] = useState(false);

  const foreignMovies = [
    {
      id: '1',
      title: '라라랜드',
      posterUrl: 'https://readdy.ai/api/search-image?query=La%20La%20Land%20romantic%20musical%20movie%20poster%20with%20dreamy%20colorful%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20vibrant%20colors%20and%20cinematic%20composition&width=150&height=200&seq=rec1&orientation=portrait'
    },
    {
      id: '2',
      title: '어바웃 타임',
      posterUrl: 'https://readdy.ai/api/search-image?query=About%20Time%20romantic%20comedy%20movie%20poster%20with%20warm%20heartwarming%20background%20showcasing%20romantic%20movie%20poster%20design%20with%20cozy%20atmosphere%20and%20emotional%20composition&width=150&height=200&seq=rec2&orientation=portrait'
    },
    {
      id: '3',
      title: '인터스텔라',
      posterUrl: 'https://readdy.ai/api/search-image?query=Interstellar%20science%20fiction%20movie%20poster%20with%20cosmic%20space%20background%20showcasing%20epic%20movie%20poster%20design%20with%20celestial%20elements%20and%20futuristic%20composition&width=150&height=200&seq=rec3&orientation=portrait'
    },
    {
      id: '4',
      title: '어벤져스',
      posterUrl: 'https://readdy.ai/api/search-image?query=Avengers%20superhero%20action%20movie%20poster%20with%20heroic%20dynamic%20background%20showcasing%20action%20movie%20poster%20design%20with%20superhero%20elements%20and%20epic%20composition&width=150&height=200&seq=rec4&orientation=portrait'
    },
    {
      id: '5',
      title: '타이타닉',
      posterUrl: 'https://readdy.ai/api/search-image?query=Titanic%20romantic%20movie%20poster%20with%20oceanic%20blue%20background%20showcasing%20classic%20movie%20poster%20design%20with%20romantic%20themes%20and%20epic%20scale%20composition&width=150&height=200&seq=rec5&orientation=portrait'
    },
    {
      id: '6',
      title: '조커',
      posterUrl: 'https://readdy.ai/api/search-image?query=Joker%20psychological%20thriller%20movie%20poster%20with%20dark%20dramatic%20background%20showcasing%20intense%20movie%20poster%20design%20with%20psychological%20elements%20and%20dramatic%20lighting&width=150&height=200&seq=rec6&orientation=portrait'
    }
  ];

  const domesticMovies = [
    {
      id: '7',
      title: '기생충',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=150&height=200&seq=rec7&orientation=portrait'
    },
    {
      id: '8',
      title: '올드보이',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20oldboy%20poster%20with%20dramatic%20dark%20background%20showcasing%20intense%20movie%20poster%20design%20with%20bold%20typography%20and%20cinematic%20composition&width=150&height=200&seq=rec8&orientation=portrait'
    },
    {
      id: '9',
      title: '아가씨',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=150&height=200&seq=rec9&orientation=portrait'
    },
    {
      id: '10',
      title: '버닝',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20mystery%20drama%20movie%20burning%20poster%20with%20atmospheric%20moody%20background%20showcasing%20artistic%20movie%20poster%20design%20with%20psychological%20elements&width=150&height=200&seq=rec10&orientation=portrait'
    },
    {
      id: '11',
      title: '극한직업',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20action%20comedy%20movie%20extreme%20job%20poster%20with%20vibrant%20energetic%20background%20showcasing%20comedy%20movie%20poster%20design%20with%20dynamic%20composition&width=150&height=200&seq=rec11&orientation=portrait'
    },
    {
      id: '12',
      title: '신과함께',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20fantasy%20movie%20along%20with%20the%20gods%20poster%20with%20mystical%20supernatural%20background%20showcasing%20fantasy%20movie%20poster%20design%20with%20ethereal%20elements&width=150&height=200&seq=rec12&orientation=portrait'
    }
  ];

  const handleRecommendation = () => {
    setShowRecommendation(true);
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const goToSearch = () => {
    navigate('/search');
  };

  if (!showRecommendation) {
    return (
      <div className="min-h-screen bg-white pb-20">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* 제목 */}
          <h1 className="text-xl font-bold text-center mb-8">내 영화 추천받기</h1>
          
          {/* 이미지와 텍스트 */}
          <div className="text-center mb-8">
            <div className="w-40 h-40 mx-auto mb-4 bg-gray-100 rounded-lg overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=Modern%20minimalist%20illustration%20of%20movie%20recommendation%20concept%20with%20colorful%20simple%20background%20showing%20movie%20icons%20cinema%20elements%20and%20recommendation%20symbols%20with%20clean%20design&width=160&height=160&seq=recmain&orientation=squarish"
                alt="영화 추천"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="text-gray-600 text-sm">더 자세한 추천을 위해 입력해주세요</p>
          </div>

          {/* 입력 필드 */}
          <div className="mb-6">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="어떤 영화를 좋아하시나요?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* 추천받기 버튼 */}
          <button
            onClick={handleRecommendation}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium cursor-pointer hover:bg-blue-700 whitespace-nowrap"
          >
            내 취향 영화 추천받기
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

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 분석 결과 코멘트 */}
        <div className="text-center mb-8">
          <p className="text-gray-700 text-sm leading-relaxed">
            감성적이고 드라마틱한 스토리를 선호하시는군요! 로맨스와 휴먼드라마 장르를 추천드립니다.
          </p>
        </div>

        {/* 내 취향 영화 추천 */}
        <h2 className="text-lg font-bold mb-6">내 취향 영화 추천</h2>

        {/* 해외영화 섹션 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">해외영화</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">성인영화 필터링</span>
              <button
                onClick={() => setForeignMovieFilter(!foreignMovieFilter)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                  foreignMovieFilter ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    foreignMovieFilter ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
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

        {/* 국내영화 섹션 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-800">국내영화</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">성인영화 필터링</span>
              <button
                onClick={() => setDomesticMovieFilter(!domesticMovieFilter)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                  domesticMovieFilter ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    domesticMovieFilter ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {domesticMovies.map((movie) => (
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

        {/* 하단 버튼 */}
        <div className="mt-12 mb-8">
          <button
            onClick={goToSearch}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium cursor-pointer hover:bg-gray-200 whitespace-nowrap"
          >
            더 정확한 추천을 위해 평가하러 가기
          </button>
        </div>
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
