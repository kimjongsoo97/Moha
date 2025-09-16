import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ColMovieListItem from '../../components/section/ColMovieListItem';
import FilterBar from '../../components/section/FilterBar';
import PageHeader from '../../components/layout/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function Search() {
  const navigate = useNavigate();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['전체']);
  const [movieRatings, setMovieRatings] = useState<Record<string, number>>({});
  const [wishlistedMovies, setWishlistedMovies] = useState<Set<string>>(new Set());

  const genres = [
    '전체', '로맨스', '추리', '액션', '코미디',
    '드라마', '스릴러', 'SF', '판타지', '애니메이션'
  ];

  // ✅ 각 영화에 genre 배열을 추가
  const movies = [
    {
      id: '1',
      title: '기생충',
      genres: ['드라마', '스릴러'],
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=150&height=200&seq=search1&orientation=portrait',
      country: '한국',
      releaseYear: '2019',
      rating: movieRatings['1'] || 0
    },
    {
      id: '2',
      title: '올드보이',
      genres: ['스릴러', '액션'],
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20oldboy%20poster%20with%20dramatic%20dark%20background%20showcasing%20intense%20movie%20poster%20design%20with%20bold%20typography%20and%20cinematic%20composition&width=150&height=200&seq=search2&orientation=portrait',
      country: '한국',
      releaseYear: '2003',
      rating: movieRatings['2'] || 0
    },
    {
      id: '3',
      title: '아가씨',
      genres: ['로맨스', '드라마'],
      posterUrl: 'https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=150&height=200&seq=search3&orientation=portrait',
      country: '한국',
      releaseYear: '2016',
      rating: movieRatings['3'] || 0
    },
    {
      id: '4',
      title: '타이타닉',
      genres: ['로맨스', '드라마'],
      posterUrl: 'https://readdy.ai/api/search-image?query=Titanic%20romantic%20movie%20poster%20with%20oceanic%20blue%20background%20showcasing%20classic%20movie%20poster%20design%20with%20romantic%20themes%20and%20epic%20scale%20composition&width=150&height=200&seq=search4&orientation=portrait',
      country: '미국',
      releaseYear: '1997',
      rating: movieRatings['4'] || 0
    },
    {
      id: '5',
      title: '인터스텔라',
      genres: ['SF', '드라마'],
      posterUrl: 'https://readdy.ai/api/search-image?query=Interstellar%20science%20fiction%20movie%20poster%20with%20cosmic%20space%20background%20showcasing%20epic%20movie%20poster%20design%20with%20celestial%20elements%20and%20futuristic%20composition&width=150&height=200&seq=search5&orientation=portrait',
      country: '미국',
      releaseYear: '2014',
      rating: movieRatings['5'] || 0
    },
    {
      id: '6',
      title: '조커',
      genres: ['스릴러', '드라마'],
      posterUrl: 'https://readdy.ai/api/search-image?query=Joker%20psychological%20thriller%20movie%20poster%20with%20dark%20dramatic%20background%20showcasing%20intense%20movie%20poster%20design%20with%20psychological%20elements%20and%20dramatic%20lighting&width=150&height=200&seq=search6&orientation=portrait',
      country: '미국',
      releaseYear: '2019',
      rating: movieRatings['6'] || 0
    }
  ];

  // ✅ 검색어 + 선택된 장르 모두 필터
  const filteredMovies = movies.filter(movie => {
    const matchTitle = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchGenre =
      selectedGenres.includes('전체') ||
      selectedGenres.some(g => movie.genres.includes(g));
    return matchTitle && matchGenre;
  });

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

  const clearSearch = () => setSearchQuery('');

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="검색" />
      <div className="bg-white z-40 mt-4">
        <div className="max-w-lg mx-auto px-4 py-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={() => {}}
            onClear={clearSearch}
            placeholder="영화 제목을 검색해보세요"
          />
        </div>
      </div>

      {/* 장르 필터 */}
      <FilterBar
        genres={genres}
        selectedGenres={selectedGenres}
        onGenreClick={handleGenreClick}
        variant={isDesktop ? 'wrap' : 'scroll'}
      />

      {/* 영화 리스트 */}
      <div className="max-w-lg mx-auto">
        <div className="divide-y divide-gray-100">
          {filteredMovies.map(movie => (
            <ColMovieListItem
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
    </div>
  );
}
