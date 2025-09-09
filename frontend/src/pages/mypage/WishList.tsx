
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import MovieListItem from '../../components/common/movieList/MovieListItem';

export default function Wishlist() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['전체']);
  const [movieRatings, setMovieRatings] = useState<Record<string, number>>({});
  const [wishlistedMovies, setWishlistedMovies] = useState<Set<string>>(new Set(['1', '3', '5', '7', '9']));

  const genres = ['전체', '로맨스', '추리', '액션', '코미디', '드라마', '스릴러', 'SF', '판타지', '애니메이션'];

  const movies = [
    {
      id: '1',
      title: '기생충',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=150&height=200&seq=wishlist1&orientation=portrait',
      country: '한국',
      releaseYear: '2019',
      rating: movieRatings['1'] || 0
    },
    {
      id: '3',
      title: '아가씨',
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=150&height=200&seq=wishlist2&orientation=portrait',
      country: '한국',
      releaseYear: '2016',
      rating: movieRatings['3'] || 0
    },
    {
      id: '5',
      title: '인터스텔라',
      posterUrl: 'https://readdy.ai/api/search-image?query=Interstellar%20science%20fiction%20movie%20poster%20with%20cosmic%20space%20background%20showcasing%20epic%20movie%20poster%20design%20with%20celestial%20elements%20and%20futuristic%20composition&width=150&height=200&seq=wishlist3&orientation=portrait',
      country: '미국',
      releaseYear: '2014',
      rating: movieRatings['5'] || 0
    },
    {
      id: '7',
      title: '라라랜드',
      posterUrl: 'https://readdy.ai/api/search-image?query=La%20La%20Land%20musical%20movie%20poster%20with%20dreamy%20Los%20Angeles%20background%20showcasing%20romantic%20musical%20poster%20design%20with%20colorful%20dance%20themes&width=150&height=200&seq=wishlist4&orientation=portrait',
      country: '미국',
      releaseYear: '2016',
      rating: movieRatings['7'] || 0
    },
    {
      id: '9',
      title: '어바웃 타임',
      posterUrl: 'https://readdy.ai/api/search-image?query=About%20Time%20romantic%20comedy%20movie%20poster%20with%20warm%20family%20background%20showcasing%20charming%20romantic%20poster%20design%20with%20time%20travel%20themes&width=150&height=200&seq=wishlist5&orientation=portrait',
      country: '영국',
      releaseYear: '2013',
      rating: movieRatings['9'] || 0
    }
  ];

  const handleBack = () => {
    navigate('/mypage');
  };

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

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* 헤더 */}
      <div className="sticky top-0 bg-white border-b border-gray-200 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 relative">
          {/* 뒤로가기 버튼 */}
          <button
            onClick={handleBack}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/10 rounded-full flex items-center justify-center cursor-pointer"
          >
            <i className="ri-arrow-left-line text-gray-800 text-lg"></i>
          </button>
          
          <h1 className="text-lg font-bold text-center">찜 목록</h1>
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
        {movies.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {movies.map((movie) => (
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
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <i className="ri-heart-line text-gray-400 text-2xl"></i>
            </div>
            <p className="text-gray-500 text-center mb-2">아직 찜한 영화가 없어요</p>
            <p className="text-gray-400 text-sm text-center">마음에 드는 영화를 찜해보세요!</p>
          </div>
        )}
      </div>

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
