import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StarRating from "../../components/common/StarRating";
import PageHeader from "../../components/layout/PageHeader";
import RowMovieSection from "../../components/section/RowMovieSection";
import FilterButton from "@/components/common/FilterButton";
import Button from "../../components/common/Button";

export default function MovieDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [rating, setRating] = useState(0);
  const [showFullSummary, setShowFullSummary] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderVisible(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const movieData = {
    id: id || "1",
    title: "기생충",
    originalTitle: "Parasite",
    posterUrl:
      "https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting%2C%20bright%20poster%20with%20clear%20text%20visibility&width=400&height=600&seq=detail1&orientation=portrait",
    ageRating: "15+",
    genre: "드라마",
    country: "대한민국",
    director: "봉준호",
    releaseYear: "2019",
    runningTime: "132분",
    hashtags: ["#사회비판", "#계급갈등", "#블랙코미디", "#아카데미수상작"],
    summary:
      "전원백수로 살 길 막막하지만 한 가족 네 식구가 모두 붙어살면서도 우애 좋고 낙천적인 기택(송강호) 가족. 장남 기우(최우식)에게 명문대생 친구가 연결시켜 준 고액 과외 자리는 모처럼 싹튼 고정수입의 희망이다. 드디어 흘러 들어간 박사장(이선균) 집. 그런데 이게 어떻게 된 걸까? 하나씩 박사장 가족에게 고용되기 시작하는 기택네 식구들. 그러나 평온하던 그들 사이에 예상치 못한 사건이 터지고, 걷잡을 수 없는 사태로 번져가는데…",
  };
  const similarMovies = [
    {
      id: "2",
      title: "올드보이",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20oldboy%20poster%20with%20dramatic%20dark%20background%20showcasing%20intense%20movie%20poster%20design%20with%20bold%20typography%20and%20cinematic%20composition&width=200&height=300&seq=similar1&orientation=portrait",
    },
    {
      id: "3",
      title: "아가씨",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20period%20drama%20movie%20the%20handmaiden%20poster%20with%20elegant%20vintage%20background%20showcasing%20sophisticated%20movie%20poster%20design%20with%20artistic%20composition&width=200&height=300&seq=similar2&orientation=portrait",
    },
    {
      id: "4",
      title: "버닝",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20indie%20movie%20burning%20poster%20with%20mysterious%20atmospheric%20background%20showcasing%20artistic%20movie%20poster%20design%20with%20subtle%20lighting%20and%20contemplative%20mood&width=200&height=300&seq=similar3&orientation=portrait",
    },
    {
      id: "5",
      title: "미나리",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20American%20family%20drama%20minari%20poster%20with%20warm%20rural%20background%20showcasing%20heartwarming%20movie%20poster%20design%20with%20natural%20lighting%20and%20family%20themes&width=200&height=300&seq=similar4&orientation=portrait",
    },
    {
      id: "31",
      title: "곡성",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20horror%20mystery%20movie%20the%20wailing%20poster%20with%20dark%20forest%20background%20showcasing%20eerie%20horror%20poster%20design%20with%20supernatural%20thriller%20themes&width=200&height=300&seq=similar5&orientation=portrait",
    },
    {
      id: "32",
      title: "밀양",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20drama%20movie%20secret%20sunshine%20poster%20with%20emotional%20landscape%20background%20showcasing%20dramatic%20movie%20poster%20design%20with%20psychological%20depth%20themes&width=200&height=300&seq=similar6&orientation=portrait",
    },
    {
      id: "33",
      title: "마더",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20thriller%20movie%20mother%20poster%20with%20dark%20maternal%20background%20showcasing%20intense%20psychological%20thriller%20poster%20design%20with%20family%20drama%20themes&width=200&height=300&seq=similar7&orientation=portrait",
    },
    {
      id: "34",
      title: "추격자",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20crime%20thriller%20movie%20the%20chaser%20poster%20with%20urban%20night%20background%20showcasing%20gritty%20crime%20poster%20design%20with%20noir%20thriller%20themes&width=200&height=300&seq=similar8&orientation=portrait",
    },
    {
      id: "35",
      title: "황해",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20action%20thriller%20movie%20the%20yellow%20sea%20poster%20with%20brutal%20action%20background%20showcasing%20intense%20action%20poster%20design%20with%20crime%20thriller%20themes&width=200&height=300&seq=similar9&orientation=portrait",
    },
    {
      id: "36",
      title: "도가니",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20social%20drama%20movie%20silenced%20poster%20with%20powerful%20justice%20background%20showcasing%20impactful%20social%20drama%20poster%20design%20with%20human%20rights%20themes&width=200&height=300&seq=similar10&orientation=portrait",
    },
  ];

  const handleFavoriteToggle = () => setIsFavorite(!isFavorite);

  const handleSimilarMovieClick = (movieId: string) =>
    navigate(`/movie/${movieId}`);

  const truncatedSummary =
    movieData.summary.length > 150
      ? movieData.summary.substring(0, 150) + "..."
      : movieData.summary;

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
    { score: 0.5, text: "🤢 최악이에요, 팝콘도 태운 맛" },
    { score: 1.0, text: "😖 정말 별로예요, 눅눅한 팝콘 같아요" },
    { score: 1.5, text: "🥱 끝까지 힘들었어요, 밍밍한 팝콘 수준" },
    { score: 2.0, text: "😕 아쉬웠어요, 식은 팝콘 느낌" },
    { score: 2.5, text: "😐 그냥 그랬어요, 평범한 팝콘 한 컵" },
    { score: 3.0, text: "🙂 볼만했어요, 따끈한 팝콘처럼 무난" },
    { score: 3.5, text: "😋 꽤 괜찮아요, 고소한 팝콘 같았어요" },
    { score: 4.0, text: "🤩 재밌게 봤어요, 갓 튀긴 팝콘 느낌" },
    { score: 4.5, text: "🥳 정말 좋았어요, 버터 듬뿍 팝콘" },
    { score: 5.0, text: "🏆 최고예요, 인생 최고의 팝콘!" },
  ];

  // 현재 rating에 맞는 문구 가져오기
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
            src={movieData.posterUrl}
            alt={movieData.title}
            className="w-full h-full object-cover object-top pointer-events-none"
          />
        </div>

        {/* Poster floating button */}
        {!isHeaderVisible && favoriteButtonForPoster}

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          {/* 원제목 - */}
          <p className="text-gray-200 text-s mb-1">{movieData.originalTitle}</p>

          {/* 한글 제목 */}
          <h1 className="text-white text-3xl font-bold mb-2">
            {movieData.title}
          </h1>

          {/* 태그들 */}
          <div className="flex flex-wrap gap-1 mb-2">
            {movieData.hashtags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-full text-sm whitespace-nowrap cursor-pointer transition-colors bg-custom-red text-white border border-custom-red"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 개봉년도 / 장르 / 국가 */}
          <p className="text-gray-200 text-sm mb-1">
            {movieData.releaseYear} · {movieData.genre} · {movieData.country}
          </p>

          {/* 러닝타임 / 청불 여부 */}
          <p className="text-gray-200 text-sm">
            {movieData.runningTime} · {movieData.ageRating}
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
              onRatingChange={setRating}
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
            {movieData.director}
          </p>
        </div>

        <hr />
        {/* 줄거리 */}
        <div className="mt-6 mb-6 max-w-2xl mx-auto">
          <h3 className="text-lg font-bold mb-3">줄거리</h3>
          <p className="text-gray-700 leading-relaxed text-sm">
            {showFullSummary ? movieData.summary : truncatedSummary}
          </p>
          {movieData.summary.length > 150 && (
            <div className="text-center mt-2">
              <Button
                onClick={() => setShowFullSummary(!showFullSummary)}
                variant="primary"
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
                className="text-blue-600 text-sm cursor-pointer"
                variant="empty"
              />
            </div>
          )}
        </div>

        <hr className="my-8 border-gray-300" />

        {/* 비슷한 영화 */}
        <RowMovieSection
          title="비슷한 영화"
          movies={similarMovies}
          onMovieClick={handleSimilarMovieClick}
          hideRank={true}
        />
      </div>
    </div>
  );
}
