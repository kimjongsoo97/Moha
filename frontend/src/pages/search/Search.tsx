import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import ColMovieListItem from "../../components/section/ColMovieListItem";
import FilterBar from "../../components/section/FilterBar";
import PageHeader from "../../components/layout/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import { getMovieList, getSearch } from "@/apis/movieApi";
import { postRatings } from "@/apis/ratingsApi";
import { addWish, deleteWish } from "@/apis/wishApi";
import ColMovieListSkeleton from "@/components/common/skeleton/ColMovieSkeleton";
import { useConfirm } from "@/components/common/ConfirmContext";

type Movie = {
  movieId?: number;
  tmdbMovieId?: number;
  title: string;
  originalTitle?: string;
  releaseDate?: string;
  originCountry?: string[];
  countries?: string[];
  posterPath: string;
  adult?: boolean;
  genres?: string[];
  myRating?: number | null;
  wishlisted?: boolean;
};

export default function Search() {
  const MIN_QUERY_LEN = 2;
  const navigate = useNavigate();

  // UI states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>(["전체"]);

  // data & paging states
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0); // 현재 페이지 (0-based)
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [hasNext, setHasNext] = useState(true); // 더 불러올 수 있는지
  const [initialFetched, setInitialFetched] = useState(false); // 첫 로드 완료 여부

  const lastRequestedPageRef = useRef<number | null>(null); // 같은 페이지 중복요청 방지
  const fetchPageRef = useRef<(p: number) => Promise<void>>(async () => {});
  const sentinelRef = useRef<HTMLDivElement | null>(null); // 무한스크롤 sentinel

  const keyOf = (m: any) => String(m.movieId);

  const { alert } = useConfirm();

  const loadingRef = useRef(false);

  const termRef = useRef<string>("");
  const reqIdRef = useRef(0);

  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  const isAllSelected = selectedGenres.includes("전체");
  const genres = ["전체", "로맨스", "액션", "코미디", "드라마", "스릴러", "SF", "판타지", "애니메이션"];

  const mergeMovies = useCallback((prev: Movie[], incoming: Movie[]) => {
    const map = new Map<string, Movie>();
    const keyOf = (m: Movie) => String(m.movieId ?? m.tmdbMovieId);
    for (const m of prev) map.set(keyOf(m), m);
    for (const m of incoming) map.set(keyOf(m), m); // 새 항목이 동일 키면 덮어씀
    return Array.from(map.values());
  }, []);

  useEffect(() => {
    fetchPageRef.current = async (targetPage: number) => {
      const trimmed = searchQuery.trim();
      const len = trimmed.length;

      if (len > 0 && len < MIN_QUERY_LEN) {
        return;
      }

      const sameTerm = termRef.current === trimmed;
      if (loadingRef.current && sameTerm && lastRequestedPageRef.current === targetPage) {
        return;
      }

      const myReqId = ++reqIdRef.current;
      termRef.current = trimmed;

      if (totalPages !== null && targetPage >= totalPages) {
        setHasNext(false);
        return;
      }

      setLoading(true);
      lastRequestedPageRef.current = targetPage;

      try {
        const trimmed = searchQuery.trim();
        if (trimmed && trimmed.length < 2) return;
        const res = trimmed.length ? await getSearch(trimmed, targetPage) : await getMovieList(targetPage);

        if (reqIdRef.current !== myReqId) return;

        if (res?.data?.success) {
          const content: Movie[] = res.data.data?.content ?? [];
          const tp: number = res.data.data?.page?.totalPages ?? 0;
          const pn: number = res.data.data?.page?.number ?? targetPage;

          setMovies((prev) => mergeMovies(prev, content));
          setTotalPages(tp);
          setPage(pn);
          setHasNext(pn + 1 < tp);
        } else {
          setHasNext(false);
        }
      } catch (e) {
        // console.error(e);
      } finally {
        if (reqIdRef.current === myReqId) {
          setLoading(false);
          setInitialFetched(true);
        }
      }
    };
  }, [searchQuery, totalPages, mergeMovies]); // , fetchPageRef.current

  // 검색 쿼리 변경 시: 디바운스 후 첫 페이지부터 다시 로드
  useEffect(() => {
    const trimmed = searchQuery.trim();
    const len = trimmed.length;

    // 2글자 미만이면 아무 것도 안 함 (단, 빈 문자열은 초기 목록 로드를 위해 허용)
    if (len > 0 && len < MIN_QUERY_LEN) return;

    const t = setTimeout(() => {
      setMovies([]);
      setPage(0);
      setTotalPages(null);
      setHasNext(true);
      setInitialFetched(false);
      lastRequestedPageRef.current = null;
      // 중복 호출 방지는 fetchPageRef 내부에서 lastRequestedPageRef 체크로 처리
      fetchPageRef.current(0);
    }, 300); // 초기 진입 즉시 1회 호출

    return () => clearTimeout(t);
  }, [searchQuery]);

  const userScrolledRef = useRef(false);
  useEffect(() => {
    const onScroll = () => {
      userScrolledRef.current = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isAllSelected) return;
    if (!initialFetched) return; // 첫 페이지 로드 전엔 작동 금지
    if (!hasNext) return;
    const node = sentinelRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!userScrolledRef.current) return; // 유저가 스크롤하기 전엔 금지
        if (entry.isIntersecting && !loading && hasNext) {
          const nextPage = (page ?? 0) + 1;
          fetchPageRef.current(nextPage);
        }
      },
      { rootMargin: "0px", threshold: 0.15 } // 프리페치 완화
    );

    io.observe(node);
    return () => io.disconnect();
  }, [isAllSelected, page, hasNext, loading, initialFetched]);

  // 장르 필터링 (전체가 아니면 로컬에서만 필터)
  const filteredMovies = useMemo(() => {
    if (isAllSelected) return movies;
    return movies.filter((m) => selectedGenres.some((g) => (m.genres ?? []).includes(g)));
  }, [movies, selectedGenres, isAllSelected]);

  // 장르 클릭 로직
  const handleGenreClick = (genre: string) => {
    if (genre === "전체") {
      setSelectedGenres(["전체"]);
      return;
    }
    const base = selectedGenres.includes("전체") ? [] : selectedGenres;
    const already = base.includes(genre);
    const next = already ? base.filter((g) => g !== genre) : [...base, genre];
    setSelectedGenres(next.length ? next : ["전체"]);
  };

  // 서버 응답 기반으로 목록 상태 갱신
  const patchRatingInLists = (movieId: string, next: number | null) => {
    setMovies((prev) => prev.map((m) => (keyOf(m) === movieId ? { ...m, myRating: next } : m)));
    // ratings 탭 등 다른 리스트가 따로 있으면 거기도 동일하게 갱신/제거
    // setRatingMovies(...), 등등
  };

  // 레이팅 변경 (controlled): 서버 호출 후 목록 내 해당 영화 myRating 갱신
  const handleRatingChange = async (movieId: string, newRating: number) => {
    try {
      // 서버엔 "항상" 클릭한 점수를 보낸다
      const res = await postRatings(Number(movieId), newRating);
      const payload = res?.data?.data as
        | {
            action: "CREATED" | "UPDATED" | "DELETED";
            movieId: number;
            rating: number | null;
          }
        | undefined;
      if (!payload) return;

      const { action, rating } = payload;

      if (action === "DELETED") {
        // 삭제이면 현재 화면에서는 0(또는 null)로 반영 및 탭별 후처리
        patchRatingInLists(movieId, null);
        // 예: ratings 탭에서 목록 제거 등 필요한 후처리
        // setRatingMovies(prev => prev.filter(m => keyOf(m) !== movieId));
      } else {
        // CREATED/UPDATED → 서버가 돌려준 rating으로 동기화
        const next = rating ?? null;
        patchRatingInLists(movieId, next);
      }
    } catch (e) {
      console.error("별점 저장 실패:", e);
      await alert("평가 저장에 실패했습니다.");
    }
  };

  // 찜 토글: API 호출 후 해당 아이템만 wishlisted 토글
  const handleWishlistToggle = async (movieId: string) => {
    const key = movieId;
    const idx = movies.findIndex((m) => String(m.movieId ?? m.tmdbMovieId) === key);
    if (idx < 0) return;

    const nowWish = !!movies[idx].wishlisted;
    try {
      if (nowWish) {
        await deleteWish(Number(movieId));
      } else {
        await addWish(Number(movieId));
      }
      setMovies((prev) => prev.map((m) => (String(m.movieId ?? m.tmdbMovieId) === key ? { ...m, wishlisted: !nowWish } : m)));
    } catch (e) {
      // console.error("위시리스트 토글 실패:", e);
    }
  };

  const clearSearch = () => setSearchQuery("");
  const handleMovieClick = (movieId: string) => navigate(`/movie/${movieId}`);

  // Empty State 컴포넌트
  const EmptyState = ({ icon = "ri-search-line", title = "검색 결과가 없어요", desc = "다른 키워드로 다시 검색해보세요." }: { icon?: string; title?: string; desc?: string }) => (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i className={`${icon} text-gray-400 text-2xl`} />
      </div>
      <p className="text-gray-500 text-center mb-2">{title}</p>
      <p className="text-gray-400 text-sm text-center">{desc}</p>
    </div>
  );

  const tooShortQuery = initialFetched && searchQuery.trim().length > 0 && searchQuery.trim().length < MIN_QUERY_LEN;

  const showSearchEmpty = initialFetched && searchQuery.trim().length >= MIN_QUERY_LEN && (movies.length === 0 || (isAllSelected ? movies.length : filteredMovies.length) === 0);

  return (
    <div className="min-h-screen w-full bg-white pt-16">
      <PageHeader title="영화 검색" showBackButton={false} />

      {/* 검색창 */}
      <div className="pt-4 px-5">
        <div className="w-full mx-auto">
          <SearchBar value={searchQuery} onChange={setSearchQuery} onSearch={() => {}} onClear={clearSearch} placeholder="검색어를 두 글자 이상 입력해 주세요" />
        </div>
      </div>

      {/* 장르 필터 */}
      <FilterBar genres={genres} selectedGenres={selectedGenres} onGenreClick={handleGenreClick} variant="scroll" />

      {/* 리스트 */}
      <div className="w-full mx-auto">
        {/* 초기/추가 로딩 스켈레톤 */}
        {loading && movies.length === 0 && <ColMovieListSkeleton rows={8} />}

        {/* 검색어 길이 안내 */}
        {tooShortQuery && <EmptyState icon="ri-information-line" title="검색어가 너무 짧아요" desc={`검색어를 ${MIN_QUERY_LEN}글자 이상 입력해 주세요.`} />}

        {/* 검색 결과 없음 안내 (2글자 이상 + 결과 없음) */}
        {showSearchEmpty && <EmptyState icon="ri-search-line" title="검색 결과가 없어요" desc="다른 키워드로 다시 검색해보세요." />}

        {/* 영화 목록 */}
        {!showSearchEmpty && !tooShortQuery && (
          <div className="divide-y divide-gray-100">
            {filteredMovies.map((movie) => {
              const movieId = String(movie.movieId ?? movie.tmdbMovieId);
              const currentRating = movie.myRating ?? 0;

              return (
                <div key={movieId}>
                  <ColMovieListItem
                    id={movieId}
                    title={movie.title}
                    posterUrl={movie.posterPath}
                    country={movie.countries}
                    releaseYear={movie.releaseDate?.split("-")[0] || ""}
                    rating={currentRating}
                    isWishlisted={!!movie.wishlisted}
                    onWishlistToggle={() => handleWishlistToggle(movieId)}
                    onRatingChange={(movieId, newRating) => handleRatingChange(movieId, newRating)}
                    onClick={() => handleMovieClick(movieId)}
                    genres={movie.genres}
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* 무한스크롤 sentinel: "전체"이고 더 불러올 수 있을 때만 표시 */}
        {isAllSelected && initialFetched && !loading && hasNext && <div ref={sentinelRef} className="h-8" />}

        {/* 로딩 인디케이터 (추가 페이지 로딩 시) */}
        {isAllSelected && loading && movies.length > 0 && <ColMovieListSkeleton rows={8} />}
      </div>
    </div>
  );
}
