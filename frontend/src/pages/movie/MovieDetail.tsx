import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StarRating from "../../components/common/StarRating";
import PageHeader from "../../components/layout/PageHeader";
import RowMovieSection from "../../components/section/RowMovieSection";
import Button from "../../components/common/Button";
import { getMovieDetail } from "@/apis/movieApi";
import { postRatings } from "@/apis/ratingsApi";
import { addWish, deleteWish } from "@/apis/wishApi"; 

export default function MovieDetail() {
  const navigate = useNavigate();
  const { id } = useParams(); // 라우터에서 넘어온 {tmdbMovieId}
  const [rating, setRating] = useState(0);
  const [showFullSummary, setShowFullSummary] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [movieData, setMovieData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderVisible(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // API 호출
  useEffect(() => {
    if (!id) return;
    async function fetchMovieDetail() {
      setLoading(true);
      try {
        const res = await getMovieDetail(Number(id)); // tmdbMovieId 사용
        if (res.data.success) {
          setMovieData(res.data.data);
        }
      } catch (e) {
        console.error("영화 상세 불러오기 실패:", e);
      } finally {
        setLoading(false);
      }
    }
    fetchMovieDetail();
  }, [id]);

 const handleFavoriteToggle = async () => {
    if (!id) return;
    try {
      if (isFavorite) {
        await deleteWish(Number(id));
        console.log("위시리스트 삭제 성공");
      } else {
        await addWish(Number(id));
        console.log("위시리스트 추가 성공");
      }
      setIsFavorite(!isFavorite); 
    } catch (e) {
      console.error("위시리스트 토글 실패:", e);
    }
  };

  const handleSimilarMovieClick = (movieId: string) =>
    navigate(`/movie/${movieId}`);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">로딩 중...</div>;
  }

  if (!movieData) {
    return <div className="min-h-screen flex items-center justify-center">영화 정보를 불러올 수 없습니다.</div>;
  }

  const truncatedSummary =
    movieData.overview && movieData.overview.length > 150
      ? movieData.overview.substring(0, 150) + "..."
      : movieData.overview;

  const handleRatingChange = async (newRating: number) => {
    setRating(newRating);
    try {
      await postRatings(Number(id), newRating);
      console.log("평점 저장 성공:", newRating);
    } catch (e) {
      console.error("평점 저장 실패:", e);
    }
  };
  // Header button
  const favoriteButtonForHeader = (
    <button
      onClick={handleFavoriteToggle}
      className="w-8 h-8 flex items-center justify-center z-50"
    >
      <i
        className={`${
          isFavorite
            ? "ri-bookmark-fill text-red-500"
            : "ri-bookmark-line text-gray-500"
        } text-2xl`}
      ></i>
    </button>
  );

  // Poster overlay button
  const favoriteButtonForPoster = (
    <button
      onClick={handleFavoriteToggle}
      className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center cursor-pointer z-50"
    >
      <i
        className={`${
          isFavorite ? "ri-bookmark-fill text-red-500" : "ri-bookmark-line text-white"
        } text-lg`}
      ></i>
    </button>
  );

  // 한 줄 평 매핑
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
  const currentComment = ratingComments.reduce((prev, curr) => {
    return rating >= curr.score ? curr.text : prev;
  }, "평점을 선택해주세요");

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title={movieData.title}
        className={`transition-opacity duration-300 ${
          isHeaderVisible ? "opacity-100" : "opacity-0"
        }`}
        rightContent={isHeaderVisible ? favoriteButtonForHeader : null}
      />

      {/* 포스터 영역 */}
      <div className="relative max-w-lg mx-auto">
        <div className="w-full max-w-lg mx-auto bg-gray-200 overflow-hidden aspect-[2/3]">
          <img
            src={movieData.posterPath}
            alt={movieData.title}
            className="w-full h-full object-cover object-top pointer-events-none"
          />
        </div>

        {!isHeaderVisible && favoriteButtonForPoster}

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <p className="text-gray-200 text-s mb-1">{movieData.originalTitle}</p>
          <h1 className="text-white text-3xl font-bold mb-2">{movieData.title}</h1>

          {/* 태그 (genres) */}
          <div className="flex flex-wrap gap-1 mb-2">
            {movieData.genres?.map((genre: string, idx: number) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors bg-custom-red text-white border border-custom-red"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* 개봉년도 / 장르 / 국가 */}
          <p className="text-gray-200 text-sm mb-1">
            {movieData.releaseDate?.split("-")[0]} · {movieData.genres?.join(", ")} ·{" "}
            {movieData.countries?.join(", ")}
          </p>

          {/* 러닝타임 / 청불 여부 */}
          <p className="text-gray-200 text-sm">
            {movieData.runtime}분 · {movieData.adult ? "청불" : "전체 관람가"}
          </p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* 평점 */}
        <div className="mb-6 text-center">
          <h3 className="text-lg font-bold mb-3">평점을 남겨보세요</h3>
          <div className="flex justify-center">
         <StarRating
            rating={rating}
            onRatingChange={handleRatingChange}
            size="3xl"
            showScore={false}
          />

          </div>
          <p className="text-gray-700 mt-2">{currentComment}</p>
        </div>
        <hr />

        {/* 감독 */}
        <div className="mt-6 mb-6 max-w-2xl mx-auto">
          <h3 className="text-lg font-bold mb-3">감독</h3>
          <p className="text-gray-700 leading-relaxed text-sm">
            {movieData.director || "정보 없음"}
          </p>
        </div>

        <hr />

        {/* 줄거리 */}
        <div className="mt-6 mb-6 max-w-2xl mx-auto">
          <h3 className="text-lg font-bold mb-3">줄거리</h3>
          <p className="text-gray-700 leading-relaxed text-sm">
            {showFullSummary ? movieData.overview : truncatedSummary}
          </p>
          {movieData.overview && movieData.overview.length > 150 && (
            <div className="text-center mt-2">
              <Button
                onClick={() => setShowFullSummary(!showFullSummary)}
                text={
                  <>
                    {showFullSummary ? "접기" : "더보기"}
                    <i
                      className={`ri-arrow-${
                        showFullSummary ? "up" : "down"
                      }-s-fill`}
                    ></i>
                  </>
                }
                variant="empty"
                className="text-blue-600 text-sm cursor-pointer"
              />
            </div>
          )}
        </div>

        <hr className="my-8 border-gray-300" />

        {/* 비슷한 영화 */}
        <RowMovieSection
          title="비슷한 영화"
          movies={movieData.similarMovies?.map((m: any) => ({
            id: String(m.movieId),
            title: m.title,
            posterUrl: m.posterPath,
          }))}
          onMovieClick={handleSimilarMovieClick}
          hideRank={true}
        />
      </div>
    </div>
  );
}
