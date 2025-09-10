import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import BottomNavigation from '../../components/layout/BottomNavigation';
import Footer from '../../components/layout/Footer';
import BackButton from '../../components/common/BackButton';
import FilterBar from '../../components/section/FilterBar';
import ColMovieList from '../../components/container/ColMovieList';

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
          <BackButton />
          
          <h1 className="text-lg font-bold text-center">찜 목록</h1>
        </div>
      </div>

      <FilterBar 
        genres={genres}
        selectedGenres={selectedGenres}
        onGenreClick={handleGenreClick}
      />

      <ColMovieList
        movies={movies}
        wishlistedMovies={wishlistedMovies}
        movieRatings={movieRatings}
        onWishlistToggle={handleWishlistToggle}
        onRatingChange={handleRatingChange}
        onMovieClick={handleMovieClick}
      />

      <Footer />
      <BottomNavigation 
        currentPath={location.pathname} 
        onNavigate={(path) => navigate(path)} 
      />
    </div>
  );
}
