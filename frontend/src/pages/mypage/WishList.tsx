import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import FilterBar from "../../components/section/FilterBar";
import ColMovieList from "../../components/container/ColMovieList";
import { deleteWish, getWishlist, addWish } from "@/apis/wishApi";
import { getRatedList, postRatings } from "@/apis/ratingsApi";
import ColMovieListSkeleton from "@/components/common/skeleton/ColMovieSkeleton";
import { useConfirm } from "@/components/common/ConfirmContext";


export default function Wishlist() {
  const navigate = useNavigate();
  const [selectedGenres, setSelectedGenres] = useState<string[]>(["전체"]);
  const [movieRatings, setMovieRatings] = useState<Record<string, number>>({});
  const [wishlistedMovies, setWishlistedMovies] = useState<Set<string>>(new Set());
  const [ratingMovies, setRatingMovies] = useState<any[]>([]);

  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [wlNextCursor, setWlNextCursor] = useState<string | null>(null);
  const [wlHasNext, setWlHasNext] = useState(false);
  const [rtNextCursor, setRtNextCursor] = useState<string | null>(null);
  const [rtHasNext, setRtHasNext] = useState(false);

  const [activeTab, setActiveTab] = useState<"wishlist" | "ratings">("wishlist");
  const {alert, toast} = useConfirm();

  const genres = ["전체", "로맨스", "액션", "코미디", "드라마", "스릴러", "SF", "판타지", "애니메이션"];

  const norm = (s: string) => s?.toLowerCase().trim();
  const intersects = (movieGenres: string[] = [], selected: string[]) => {
    if (!movieGenres.length) return false;
    const set = new Set(movieGenres.map(norm));
    return selected.some((g) => set.has(norm(g)));
  };

  const fetchWishlist = useCallback(async (cursor?: string | null) => {
    const paging = Boolean(cursor);
    paging ? setLoadingMore(true) : setLoading(true);
    try {
      const res = await getWishlist(20, cursor);
      if (!res?.data?.success) return;

      const { content = [], meta = {} } = res.data.data ?? {};
      const mapped = content.map((m: any) => ({
        id: String(m.movieId ?? m.tmdbMovieId ?? m.id),
        title: m.title,
        posterUrl: m.posterPath ?? m.poster ?? "",
        country: m.countries ?? [],
        releaseYear: (m.releaseDate ?? m.releasedAt ?? "").split("-")[0] || "",
        rating: m.myRating ?? m.rating ?? 0,
        genres: m.genres ?? m.genreNames ?? [],
      }));

      setMovies((prev) => (cursor ? [...prev, ...mapped] : mapped));

      setWishlistedMovies((prev) => {
        const next = new Set(prev);
        for (const m of mapped) next.add(m.id);
        return next;
      });

      setWlNextCursor(meta.nextCursor ?? null);
      setWlHasNext(Boolean(meta.hasNext));
    } catch (e) {
      // console.error("위시리스트 불러오기 실패:", e);
    } finally {
      paging ? setLoadingMore(false) : setLoading(false);
    }
  }, []);

  // 별점 탭 데이터 가져오기
  const fetchRatings = useCallback(async (cursor?: string | null) => {
    const paging = Boolean(cursor);
    paging ? setLoadingMore(true) : setLoading(true);
    try {
      const res = await getRatedList(20, cursor);
      if (!res?.data?.success) return;

      const { content = [], meta = {} } = res.data.data ?? {};
      const mapped = content.map((m: any) => ({
        id: String(m.movieId ?? m.tmdbMovieId ?? m.id),
        title: m.title,
        posterUrl: m.posterPath ?? m.poster ?? "",
        country: m.countries ?? [],
        releaseYear: (m.releaseDate ?? m.releasedAt ?? "").split("-")[0] || "",
        rating: m.myRating ?? m.rating ?? 0,
        genres: m.genres ?? m.genreNames ?? [],
        wishlisted: m.wishlisted,
      }));

      setRatingMovies((prev) => (cursor ? [...prev, ...mapped] : mapped));
      setRtNextCursor(meta.nextCursor ?? null);
      setRtHasNext(Boolean(meta.hasNext));
    } catch (e) {
      // console.error("평가 영화 불러오기 실패:", e);
    } finally {
      paging ? setLoadingMore(false) : setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "wishlist") fetchWishlist(null);
    else fetchRatings(null);
  }, [activeTab, fetchWishlist, fetchRatings]);

  useEffect(() => {
    setSelectedGenres(["전체"]);
  }, [activeTab]);

  const handleGenreClick = (genre: string) => {
    if (genre === "전체") return setSelectedGenres(["전체"]);
    const hasAll = selectedGenres.includes("전체");
    const exists = selectedGenres.includes(genre);
    const base = hasAll ? [] : selectedGenres;
    const next = exists ? base.filter((g) => g !== genre) : [...base, genre];
    setSelectedGenres(next.length ? next : ["전체"]);
  };

  const handleWishlistToggle = async (movieId: string) => {
    const movie = activeTab === "wishlist" ? movies.find((m) => m.id === movieId) : ratingMovies.find((m) => m.id === movieId);
    // wishlist 탭이면 무조건 wishlisted = true, ratings 탭이면 필드값을 신뢰
    const isWishlisted = activeTab === "wishlist" ? true : Boolean(movie?.wishlisted);

    try {
      if (isWishlisted) {
        if (!window.confirm("정말 삭제하시겠습니까?")) return;

        await deleteWish(Number(movieId));

        if (activeTab === "wishlist") {
          setMovies((prev) => prev.filter((m) => m.id !== movieId));
        } else {
          setRatingMovies((prev) => prev.map((m) => (m.id === movieId ? { ...m, wishlisted: false } : m)));
        }
      } else {
        await addWish(Number(movieId));

        if (activeTab === "ratings") {
          setRatingMovies((prev) => prev.map((m) => (m.id === movieId ? { ...m, wishlisted: true } : m)));
        } else {
          setMovies((prev) => prev.map((m) => (m.id === movieId ? { ...m, wishlisted: true } : m)));
        }
      }
    } catch (e) {
      // console.error("위시 토글 실패:", e);
      await alert("위시리스트 처리에 실패했습니다.");
    }
  };

  const handleRatingChange = async (movieId: string, newRating: number) => {
    try {
      const res = await postRatings(Number(movieId), newRating);
      const payload = res?.data?.data;
      if (!payload) return;

      const { action, rating } = payload as {
        action: "CREATED" | "UPDATED" | "DELETED";
        movieId: number;
        rating: number | null;
      };

      if (action === "DELETED") {
        setMovieRatings((prev) => {
          const { [movieId]: _, ...rest } = prev;
          return rest;
        });

        if (activeTab === "ratings") {
          setRatingMovies((prev) => prev.filter((m) => m.id !== String(movieId)));
        } else if (activeTab === "wishlist") {
          setMovies((prev) => prev.map((m) => (m.id === String(movieId) ? { ...m, rating: 0 } : m)));
        }
      } else {
        const nextRating = Number(rating ?? 0);

        setMovieRatings((prev) => ({ ...prev, [movieId]: nextRating }));

        if (activeTab === "wishlist") {
          setMovies((prev) => prev.map((m) => (m.id === String(movieId) ? { ...m, rating: nextRating } : m)));
        } else if (activeTab === "ratings") {
          setRatingMovies((prev) => {
            const idx = prev.findIndex((m) => m.id === String(movieId));
            if (idx >= 0) {
              const copy = [...prev];
              copy[idx] = { ...copy[idx], rating: nextRating };
              return copy;
            }
            return prev;
          });
        }
      }
    } catch (e) {
      // console.error("별점 저장 실패:", e);
      await alert("평가 저장에 실패했습니다.");
    }
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
    // console.log(movieId);
  };

  const displayed = activeTab === "wishlist" ? movies : ratingMovies;
  const filtered = selectedGenres.length === 1 && selectedGenres[0] === "전체" ? displayed : displayed.filter((m) => intersects(m.genres, selectedGenres));

  const handleLoadMore = () => {
    if (activeTab === "wishlist") {
      if (wlHasNext && wlNextCursor) fetchWishlist(wlNextCursor);
    } else {
      if (rtHasNext && rtNextCursor) fetchRatings(rtNextCursor);
    }
  };

  const showLoadMore = activeTab === "wishlist" ? wlHasNext && !!wlNextCursor : rtHasNext && !!rtNextCursor;

  return (
    <div className="flex flex-col items-center justify-start w-full min-h-screen">
      <PageHeader title="내 영화 목록" onBackClick={() => navigate(-1)} />
      <div className="mt-16 w-full flex-col">
        {/* 탭 영역 */}
        <div className="flex border-b w-full border-gray-200">
          <button
            className={`px-7 py-3 font-semibold transition-colors flex gap-1 items-center
              ${activeTab === "wishlist" ? "border-b-2 border-grayscale-50 text-grayscale-50" : "text-grayscale-30 hover:text-grayscale-40"}`}
            onClick={() => setActiveTab("wishlist")}
          >
            찜 목록
            <i className="ri-bookmark-line text-base"></i>
          </button>
          <button
            className={`px-7 py-3 font-semibold transition-colors flex gap-1 items-center
              ${activeTab === "ratings" ? "border-b-2 border-grayscale-50 text-grayscale-50" : "text-grayscale-30 hover:text-grayscale-40"}`}
            onClick={() => setActiveTab("ratings")}
          >
            이전 평가 영화
            <i className="ri-user-star-line text-base"></i>
          </button>
        </div>
        <FilterBar genres={genres} selectedGenres={selectedGenres} onGenreClick={handleGenreClick} variant="scroll" />

        {loading ? (
          <ColMovieListSkeleton rows={4} />
        ) : (
          <ColMovieList
            movies={filtered}
            wishlistedMovies={wishlistedMovies}
            movieRatings={movieRatings}
            onWishlistToggle={handleWishlistToggle}
            onRatingChange={(movieId, newRating) => handleRatingChange(movieId, newRating)}
            onMovieClick={handleMovieClick}
            mode={activeTab}
          />
        )}

        {/* 더보기 버튼 */}
        {showLoadMore && !loading && (
          <div className="text-center py-4">
            {loadingMore ? (
              <div className="max-w-3xl mx-auto">
                <ColMovieListSkeleton rows={2} />
              </div>
            ) : (
              <button className="px-4 py-2 bg-gray-200 rounded" onClick={handleLoadMore}>
                더 보기
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
