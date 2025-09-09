import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieListItem from '../../components/common/movieList/MovieListItem';

export default function Search() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['전체']);
  const [movieRatings, setMovieRatings] = useState<Record<string, number>>({});
  const [wishlistedMovies, setWishlistedMovies] = useState<Set<string>>(new Set());

  const genres = ['전체', '로맨스', '추리', '액션', '코미디', '드라마', '스릴러', 'SF', '판타지', '애니메이션'];

  const movies = [
    {
      id: '1',
      title: '기생충',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=150&height=200&seq=search1&orientation=portrait',
      country: '한국',
      releaseYear: '2019',
      rating: movieRatings['1'] || 0
    },
    {
      id: '2',
      title: '올드보이',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20oldboy%20poster%20with%20dramatic%20dark%20background%20showcasing%20intense%20movie%20poster%20design%20with%20bold%20typography%20and%20cinematic%20composition&width=150&height=200&seq=search2&orientation=portrait',
      country: '한국',
      releaseYear: '2003',
      rating: movieRatings['2'] || 0
    },
    {
      id: '3',
      title: '아가씨',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=150&height=200&seq=search3&orientation=portrait',
      country: '한국',
      releaseYear: '2016',
      rating: movieRatings['3'] || 0
    },
    {
      id: '4',
      title: '타이타닉',
      posterUrl: 'https://readdy.ai/api/search-image?query=Titanic%20romantic%20movie%20poster%20with%20oceanic%20blue%20background%20showcasing%20classic%20movie%20poster%20design%20with%20romantic%20themes%20and%20epic%20scale%20composition&width=150&height=200&seq=search4&orientation=portrait',
      country: '미국',
      releaseYear: '1997',
      rating: movieRatings['4'] || 0
    },
    {
      id: '5',
      title: '인터스텔라',
      posterUrl: 'https://readdy.ai/api/search-image?query=Interstellar%20science%20fiction%20movie%20poster%20with%20cosmic%20space%20background%20showcasing%20epic%20movie%20poster%20design%20with%20celestial%20elements%20and%20futuristic%20composition&width=150&height=200&seq=search5&orientation=portrait',
      country: '미국',
      releaseYear: '2014',
      rating: movieRatings['5'] || 0
    },
    {
      id: '6',
      title: '조커',
      posterUrl: 'https://readdy.ai/api/search-image?query=Joker%20psychological%20thriller%20movie%20poster%20with%20dark%20dramatic%20background%20showcasing%20intense%20movie%20poster%20design%20with%20psychological%20elements%20and%20dramatic%20lighting&width=150&height=200&seq=search6&orientation=portrait',
      country: '미국',
      releaseYear: '2019',
      rating: movieRatings['6'] || 0
    }
  ];

  // 검색 필터링 로직 추가
  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGenreClick = (genre: string) => {
    if (genre === '전체') {
      setSelectedGenres(['전체']);
    } else {
      const newGenres = selectedGenres.includes('전체') 
        ? [genre]
        : selectedGenres.includes(genre)
          ? selectedGenres.filter(g => g !== genre)
          : [...selectedGenres.filter(g => g !== '전체'), genre];
      
      setSelectedGenres(newGenres.length === 0 ? ['전체'] : newGenres);
    }
  };

  const handleWishlistToggle = (movieId: string) => {
    const newWishlisted = new Set(wishlistedMovies);
    if (newWishlisted.has(movieId)) {
      newWishlisted.delete(movieId);
    } else {
      newWishlisted.add(movieId);
    }
    setWishlistedMovies(newWishlisted);
  };

  const handleRatingChange = (movieId: string, rating: number) => {
    setMovieRatings(prev => ({
      ...prev,
      [movieId]: rating
    }));
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* 검색바 */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="영화 제목을 검색해보세요"
              className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-blue-500"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center">
              <i className="ri-search-line text-gray-400"></i>
            </div>
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                <i className="ri-close-line text-gray-400"></i>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 장르 필터 */}
      <div className="border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => handleGenreClick(genre)}
                className={`px-3 py-1 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors ${
                  selectedGenres.includes(genre)
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 영화 리스트 */}
      <div className="max-w-4xl mx-auto">
        <div className="divide-y divide-gray-100">
          {filteredMovies.map((movie) => (
            <MovieListItem
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterUrl={movie.posterUrl}
              country={movie.country}
              releaseYear={movie.releaseYear}
              rating={movie.rating}
              isWishlisted={wishlistedMovies.has(movie.id)}
              onWishlistToggle={handleWishlistToggle}
              onRatingChange={handleRatingChange}
              onClick={() => handleMovieClick(movie.id)}
            />
          ))}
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