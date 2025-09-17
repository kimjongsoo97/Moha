import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import FilterBar from '../../components/section/FilterBar';
import ColMovieList from '../../components/container/ColMovieList';
import { deleteWish, getWishlist } from '@/apis/wishApi';

export default function Wishlist() {
  const navigate = useNavigate();
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['전체']);
  const [movieRatings, setMovieRatings] = useState<Record<string, number>>({});
  const [wishlistedMovies, setWishlistedMovies] = useState<Set<string>>(new Set());
  const [ratingMovies, setRatingMovies] = useState<any[]>([]);

  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasNext, setHasNext] = useState(false);

  const [activeTab, setActiveTab] = useState<'wishlist' | 'ratings'>('wishlist');

  const genres = [
    '전체', '로맨스', '추리', '액션', '코미디',
    '드라마', '스릴러', 'SF', '판타지', '애니메이션'
  ];

const fetchWishlist = async (cursor?: string | null) => {
  setLoading(true);
  try {
    const res = await getWishlist(20, cursor);
    if (res.data.success) {
      const { content, meta } = res.data.data;

      const mappedMovies = content.map((m: any) => ({
        id: String(m.movieId ?? m.tmdbMovieId),
        title: m.title,
        posterUrl: m.posterPath,
        country: m.originCountry?.join(', ') || '',
        releaseYear: m.releaseDate?.split('-')[0] || '',
        rating: m.myRating ?? 0,
      }));
// 별점 탭 데이터 가져오기
const fetchRatings = async () => {
  setLoading(true);
  try {
    const res = await getRatedMovies(); // ⭐️ 별점 API
    if (res.data.success) {
      const mapped = res.data.data.map((m: any) => ({
        id: String(m.movieId),
        title: m.title,
        posterUrl: m.posterPath,
        country: m.originCountry?.join(', ') || '',
        releaseYear: m.releaseDate?.split('-')[0] || '',
        rating: m.myRating ?? 0,
      }));
      setRatingMovies(mapped);
    }
  } finally {
    setLoading(false);
  }
};


      // 영화 리스트 세팅 (cursor 있으면 이어붙임)
      setMovies((prev) => (cursor ? [...prev, ...mappedMovies] : mappedMovies));

      // 페이지네이션 정보
      setNextCursor(meta.nextCursor);
      setHasNext(meta.hasNext);

      // 위시리스트된 영화 ID 세팅
      setWishlistedMovies(
        new Set(mappedMovies.map((m: any) => m.id))
      );
    }
  } catch (e) {
    console.error('위시리스트 불러오기 실패:', e);
  } finally {
    setLoading(false);
  }
};  

  // useEffect(() => {
  //   fetchWishlist(null); // 첫 로딩
  // }, []);

  useEffect(() => {
  if (activeTab === 'wishlist') fetchWishlist(null);
  else fetchRatings();
}, [activeTab]);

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

const handleWishlistToggle = async (movieId: string) => {
  // 안내 문구 띄우기
  const confirmDelete = window.confirm("정말 삭제하시겠습니까?");
  if (!confirmDelete) return;

  try {
    await deleteWish(Number(movieId)); // 서버에서 삭제
    setWishlistedMovies((prev) => {
      const updated = new Set(prev);
      updated.delete(movieId);
      return updated;
    });
    setMovies((prev) => prev.filter((m) => m.id !== movieId)); // 리스트에서도 제거
    console.log("위시리스트 삭제 성공:", movieId);
  } catch (e) {
    console.error("위시리스트 삭제 실패:", e);
    alert("삭제에 실패했습니다. 다시 시도해주세요.");
  }
};

  const handleRatingChange = (movieId: string, rating: number) => {
    setMovieRatings(prev => ({
      ...prev,
      [movieId]: rating
    }));
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
    console.log(movieId)
  };

  return (
     <div className="min-h-screen flex flex-col items-center justify-start bg-white">
      <PageHeader title="내 영화 목록" onBackClick={() => navigate(-1)} />
      <div style={{ marginTop: '80px' }}>
        {/* 탭 영역 */}
        <div className="flex border-b border-gray-200">
          <button
            className={`px-6 py-3 font-semibold transition-colors 
              ${activeTab === 'wishlist'
                ? 'border-b-2 border-custom-red text-custom-red'
                : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('wishlist')}
          >
            찜목록 
            <i className="ri-bookmark-line text-lg"></i>
          </button>
          <button
            className={`px-6 py-3 font-semibold transition-colors 
              ${activeTab === 'ratings'
                ?'border-b-2 border-custom-red text-custom-red'
                : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('ratings')}
          >
            이전 평가 영화 
            <i className="ri-sticky-note-line text-lg"></i>
          </button>
        </div>
        <FilterBar 
          genres={genres}
          selectedGenres={selectedGenres}
          onGenreClick={handleGenreClick}
        />

        {loading && <p className="text-center">로딩 중...</p>}

        <ColMovieList
          movies={movies}
          wishlistedMovies={wishlistedMovies}
          movieRatings={movieRatings}
          onWishlistToggle={handleWishlistToggle}
          onRatingChange={handleRatingChange}
          onMovieClick={handleMovieClick}
        />

        {/* 더보기 버튼 */}
        {hasNext && nextCursor && (
          <div className="text-center py-4">
            <button
              className="px-4 py-2 bg-gray-200 rounded"
              onClick={() => fetchWishlist(nextCursor)}
            >
              더 보기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}