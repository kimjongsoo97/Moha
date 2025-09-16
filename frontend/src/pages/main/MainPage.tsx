import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import ServiceDescriptionModal from "../../components/modal/ServiceDescriptionModal";
import Button from "../../components/common/Button";
import RowMovieSection from "../../components/section/RowMovieSection";
import mohaMainImage from "../../assets/메인모하.png";
import {
  getFavoriteMovieList,
  getRatingList,
  getMovieDetail,
} from "@/apis/movieApi";

export default function Home() {
  const navigate = useNavigate();
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  // API 데이터 상태
  const [favoriteMovies, setFavoriteMovies] = useState<any[]>([]);
  const [ratingMovies, setRatingMovies] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [favoriteRes, ratingRes] = await Promise.all([
          getFavoriteMovieList(0, 2),
          getRatingList(0, 2),
        ]);

        if (favoriteRes.data?.success) {
          const favList = favoriteRes.data.data.content || [];
          setFavoriteMovies(
            favList
              .filter((m: any) => m.tmdbMovieId != null || m.movieId != null) // ✅ 안전 필터링
              .map((m: any) => ({
                id: m.tmdbMovieId ?? m.movieId, // 숫자 그대로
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
        console.error("홈 화면 영화 리스트 불러오기 실패:", e);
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
      console.error("영화 상세 불러오기 실패:", e);
      navigate(`/movie/${movieId}`);
    }
  };

  const handlePreferenceTest = () => {
    navigate("/test/preview");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="flex justify-center py-2 px-4">
        <div className="relative w-full max-w-md bg-custom-sky rounded-lg flex justify-center aspect-[8/7] items-center">
          <img
            src={mohaMainImage}
            alt="Moha Main"
            className="w-full h-full object-cover rounded-lg"
          />
          <div className="absolute bottom-2 left-2 text-white text-sm px-3 py-1">
            취향과 상황을 분석해
            <br />
            <span className="font-bold">
              나에게 딱 맞는 <br /> 영화 추천
            </span>{" "}
            받기
          </div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 취향 검사 버튼 */}
        <div className="text-center mb-12">
          <Button
            onClick={handlePreferenceTest}
            text="영화 취향 테스트↗"
            variant="primary"
          />
        </div>

        {/* API 연동 영화 리스트 */}
        <RowMovieSection
          title="최근 관심이 많은 영화"
          movies={ratingMovies}
          onMovieClick={handleMovieClick}
        />
        <RowMovieSection
          title="찜 순위"
          movies={favoriteMovies}
          onMovieClick={handleMovieClick}
        />
      </div>

      {/* 모달 */}
      <ServiceDescriptionModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        onStartTest={handlePreferenceTest}
      />
    </div>
  );
}
