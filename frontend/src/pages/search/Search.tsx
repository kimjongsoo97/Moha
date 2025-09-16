import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ColMovieListItem from '../../components/section/ColMovieListItem';
import FilterBar from '../../components/section/FilterBar';
import PageHeader from '../../components/layout/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { getMovieList,getSearch} from '@/apis/movieApi'; // 

export default function Search() {
  const navigate = useNavigate();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['전체']);
  const [movieRatings, setMovieRatings] = useState<Record<string, number>>({});
  const [wishlistedMovies, setWishlistedMovies] = useState<Set<string>>(new Set());
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const genres = [
    '전체', '로맨스', '추리', '액션', '코미디',
    '드라마', '스릴러', 'SF', '판타지', '애니메이션'
  ];
useEffect(() => {
  const delayDebounce = setTimeout(() => {
    async function fetchMovies() {
      setLoading(true);
      try {
        let res;
        if (searchQuery.trim()) {
          res = await getSearch(searchQuery, 0);
        } else {
          res = await getMovieList();
        }

        if (res.data.success) {
          setMovies(res.data.data.content || []);
        }
      } catch (e) {
        console.error("영화 리스트 불러오기 실패:", e);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, 500); 

  return () => clearTimeout(delayDebounce); 
}, [searchQuery]);

const filteredMovies = movies.filter(movie => {
  return (
    selectedGenres.includes("전체") ||
    selectedGenres.some(g => (movie.genres || []).includes(g))
  );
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
        {loading && <p className="text-center">로딩 중...</p>}
        <div className="divide-y divide-gray-100">
          {filteredMovies.map(movie => (
            <ColMovieListItem
              key={movie.movieId || movie.tmdbMovieId}
              id={String(movie.movieId || movie.tmdbMovieId)}
              title={movie.title}
              posterUrl={movie.posterPath}
              country={movie.originCountry?.join(', ') || ''}
              releaseYear={movie.releaseDate?.split('-')[0] || ''}
              rating={movie.myRating || 0}
              isWishlisted={movie.wishlisted || false}
              onWishlistToggle={handleWishlistToggle}
              onRatingChange={handleRatingChange}
              onClick={() =>
                handleMovieClick(String(movie.movieId || movie.tmdbMovieId))
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
