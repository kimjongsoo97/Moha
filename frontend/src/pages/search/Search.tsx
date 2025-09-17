import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ColMovieListItem from '../../components/section/ColMovieListItem';
import FilterBar from '../../components/section/FilterBar';
import PageHeader from '../../components/layout/PageHeader';
import SearchBar from '../../components/common/SearchBar';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { getMovieList, getSearch } from '@/apis/movieApi';
import { postRatings } from '@/apis/ratingsApi';
import { addWish, deleteWish } from '@/apis/wishApi';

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

  const ratingComments = [
    { score: 0.5, text: "최악이에요, 팝콘도 태운 맛" },
    { score: 1.0, text: "정말 별로예요, 눅눅한 팝콘 같아요" },
    { score: 1.5, text: "끝까지 힘들었어요, 밍밍한 팝콘 수준" },
    { score: 2.0, text: "아쉬웠어요, 식은 팝콘 느낌" },
    { score: 2.5, text: "그냥 그랬어요, 평범한 팝콘 한 컵" },
    { score: 3.0, text: "볼만했어요, 따끈한 팝콘처럼 무난" },
    { score: 3.5, text: "꽤 괜찮아요, 고소한 팝콘 같았어요" },
    { score: 4.0, text: "재밌게 봤어요, 갓 튀긴 팝콘 느낌" },
    { score: 4.5, text: "정말 좋았어요, 버터 듬뿍 팝콘" },
    { score: 5.0, text: "최고예요, 인생 최고의 팝콘!" },
  ];

  // 영화 검색/조회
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

  // 장르 필터링
  const filteredMovies = movies.filter(movie => {
    return (
      selectedGenres.includes("전체") ||
      selectedGenres.some(g => (movie.genres || []).includes(g))
    );
  });

  // 장르 클릭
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

// 위시리스트 토글
const handleWishlistToggle = async (movieId: string) => {
  const newWishlisted = new Set(wishlistedMovies);

  try {
    if (newWishlisted.has(movieId)) {
      // 이미 위시리스트에 있으면 -> 삭제
      await deleteWish(Number(movieId));
      newWishlisted.delete(movieId);
      console.log("위시리스트 삭제 성공:", movieId);
    } else {
      // 없으면 -> 추가
      await addWish(Number(movieId));
      newWishlisted.add(movieId);
      console.log("위시리스트 추가 성공:", movieId);
    }
    setWishlistedMovies(newWishlisted);
  } catch (e) {
    console.error("위시리스트 토글 실패:", e);
  }
};

  // 평점 변경 + 서버 반영
  const handleRatingChange = async (movieId: string, rating: number) => {
    console.log("movieId:",movieId)
    console.log("rating:",rating)
    setMovieRatings(prev => ({
      ...prev,
      [movieId]: rating
    }));
      console.log("rating:",rating)
    try {
      await postRatings(Number(movieId), rating);
      
      console.log("평점 저장 성공:", movieId, rating);
    } catch (e) {
      console.error("평점 저장 실패:", e);
    }
  };

  const clearSearch = () => setSearchQuery('');
  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="검색" />

      {/* 검색창 */}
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
          {filteredMovies.map(movie => {
            const movieId = String(movie.movieId || movie.tmdbMovieId);
            const currentRating = movieRatings[movieId] ?? movie.myRating ?? 0;
            const comment =
              ratingComments.find((c) => currentRating >= c.score)?.text ??
              "평점을 선택해주세요";

            return (
              <div key={movieId}>
                <ColMovieListItem
                  id={movieId}
                  title={movie.title}
                  posterUrl={movie.posterPath}
                  country={movie.originCountry?.join(', ') || ''}
                  releaseYear={movie.releaseDate?.split('-')[0] || ''}
                  rating={currentRating}
                  isWishlisted={wishlistedMovies.has(movieId)}
                  onWishlistToggle={() => handleWishlistToggle(movieId)}
                  onRatingChange={(newRating) => handleRatingChange(movieId, newRating)}
                  onClick={() => handleMovieClick(movieId)}
                />
                {/* 별점 코멘트 표시 */}
                {currentRating > 0 && (
                  <p className="text-xs text-gray-500 ml-20 mb-2">{comment}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
