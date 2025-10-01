import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HomeTopBar from "@/components/layout/HomeTopBar";
import ServiceDescriptionModal from "../../components/modal/ServiceDescriptionModal";
import Button from "../../components/common/Button";
import RowMovieSection from "../../components/section/RowMovieSection";
import mohaMainImage from "../../assets/메인모하.png";
import { getFavoriteMovieList, getRatingList, getMovieDetail } from "@/apis/movieApi";
import RowMovieSkeleton from "@/components/common/skeleton/RowMovieSkeleton";
import ProfileSkeleton from "@/components/common/skeleton/ProfileSkeleton";

export default function Home() {
  const navigate = useNavigate();
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  // API 데이터 상태
  const [favoriteMovies, setFavoriteMovies] = useState<any[]>([]);
  const [ratingMovies, setRatingMovies] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [favoriteRes, ratingRes] = await Promise.all([getFavoriteMovieList(0, 2), getRatingList(0, 2)]);

        if (favoriteRes.data?.success) {
          const favList = favoriteRes.data.data.content || [];
          setFavoriteMovies(
            favList
              .filter((m: any) => m.tmdbMovieId != null || m.movieId != null)
              .map((m: any) => ({
                id: m.tmdbMovieId ?? m.movieId,
                title: m.title,
                posterUrl: m.posterPath,
              }))
          );
        }

        if (ratingRes.data?.success) {
          const ratingList = ratingRes.data.data.content || [];
          setRatingMovies(
            ratingList
              .filter((m: any) => m.tmdbMovieId != null || m.movieId != null)
              .map((m: any) => ({
                id: m.tmdbMovieId ?? m.movieId,
                title: m.title,
                posterUrl: m.posterPath,
              }))
          );
        }
      } catch (e) {
        // console.error(e);
      } finally {
        setIsLoading(false); // ✅ 로딩 상태 false 처리
      }
    }
    fetchData();
  }, []);

  // 영화 클릭 → 상세 호출 후 이동
  const handleMovieClick = async (movieId: number) => {
    try {
      const res = await getMovieDetail(movieId);
      if (res.data?.success) {
        // 영화 상세 데이터를 state로 넘기면서 이동
        navigate(`/movie/${movieId}`, { state: res.data.data });
      } else {
        navigate(`/movie/${movieId}`);
      }
    } catch (e) {
      // console.error("영화 상세 불러오기 실패:", e);
      navigate(`/movie/${movieId}`);
    }
  };

  const handlePreferenceTest = () => {
    navigate("/test/preview");
  };

  const MAIN_IMG_URL = "/assets/main/main";

  return (
    <div className="w-full bg-white">
      {/* ★ 메인 전용 상단바 */}
      <HomeTopBar />
      {/* Hero Section */}
      <div className="px-4 py-4">
        {/* 배경을 카드(wrapper)에 깔고 반응형 비율로 줄어듦 */}
        <div
          className="relative w-full mx-auto overflow-hidden rounded-xl bg-[#080603]
                    max-w-5xl max-[639px]:aspect-[1] sm:aspect-[5/4] md:aspect-[4/3] lg:aspect-[16/10]"
        >
          {/* 이미지: 잘라내지 않고 비율 유지 + 주변은 배경색이 보임 */}
          <picture>
            <source srcSet={`${MAIN_IMG_URL}.avif`} type="image/avif" />
            <source srcSet={`${MAIN_IMG_URL}.webp`} type="image/webp" />
            <source srcSet={`${MAIN_IMG_URL}.png`} type="image/png" />
            <img src={`${MAIN_IMG_URL}.png`} alt="메인" className="absolute inset-0 w-full h-full object-contain" fetchPriority="high" decoding="async" />
          </picture>

          {/* 가독성용 그라데이션 (옵션) */}
          <div
            className="absolute inset-0 pointer-events-none
                          bg-gradient-to-b from-black/40 via-transparent to-transparent
                          md:bg-gradient-to-r md:from-black/55 md:via-transparent md:to-transparent"
          />

          {/* 텍스트: 왼쪽 상단 */}
          <div className="absolute text-white top-[7%] left-[7%] md:top-[8%] md:left-[7%]">
            {/* 보조 구: 13px ~ 16px 사이에서 카드 폭에 맞춰 유동 */}
            <p className="opacity-90 text-[clamp(13px,2.8vw,16px)]">지금 이순간,</p>
            {/* 타이틀: 20px ~ 34px 사이에서 유동 (모바일에서도 크게 보이도록 하한↑) */}
            <p className="mt-1 font-extrabold leading-tight text-[clamp(20px,7vw,34px)]">나를 위한 영화 추천</p>
          </div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 취향 검사 버튼 */}
        <div className="text-center mb-12">
          <Button onClick={handlePreferenceTest} text="영화 취향 테스트↗" variant="primary" />
        </div>
        {/* API 연동 영화 리스트 */}
        {isLoading ? (
          <>
            <RowMovieSkeleton title="최근 관심이 많은 영화" />
            <RowMovieSkeleton title="찜 순위" />
          </>
        ) : (
          <>
            <RowMovieSection title="최근 관심이 많은 영화" movies={ratingMovies} onMovieClick={handleMovieClick} />
            <RowMovieSection title="찜 순위" movies={favoriteMovies} onMovieClick={handleMovieClick} />
          </>
        )}
      </div>

      {/* 모달 */}
      <ServiceDescriptionModal isOpen={isServiceModalOpen} onClose={() => setIsServiceModalOpen(false)} onStartTest={handlePreferenceTest} />
    </div>
  );
}
