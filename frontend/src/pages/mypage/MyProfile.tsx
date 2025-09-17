// frontend/src/pages/mypage/MyProfile.tsx

import { type ReactElement } from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "../../components/common/movieList/MovieCard";
import ProfileCard from "../../components/container/ProfileCard";
import Button from "../../components/common/Button";
import PageHeader from "../../components/layout/PageHeader";
import RowMovieList from "../../components/common/movieList/RowMovieList";

export default function MyProfile() {
  const navigate = useNavigate();

  const userProfile = {
    profileImage:
      "https://readdy.ai/api/search-image?query=friendly%20young%20korean%20person%20profile%20photo%20with%20warm%20smile%20and%20natural%20lighting%2C%20professional%20headshot%20with%20simple%20background%20for%20social%20media%20avatar&width=150&height=150&seq=profile1&orientation=squarish",
    nickname: "영화광김씨",
    hashtags: ["#로맨스러버", "#스릴러매니아", "#한국영화파"],
    personalityComment: "감성적이고 스토리텔링을 중시하는 영화 감상자",
  };

  const ratingDistribution = [
    { stars: 5, count: 12, percentage: 40 },
    { stars: 4, count: 8, percentage: 27 },
    { stars: 3, count: 6, percentage: 20 },
    { stars: 2, count: 3, percentage: 10 },
    { stars: 1, count: 1, percentage: 3 },
  ];

  const genreData = [
    { genre: "로맨스", score: 90 },
    { genre: "드라마", score: 85 },
    { genre: "스릴러", score: 80 },
    { genre: "액션", score: 60 },
    { genre: "코미디", score: 70 },
    { genre: "SF", score: 40 },
    { genre: "판타지", score: 50 },
  ];

  const bestGenres = genreData.filter((g) => g.score >= 80).map((g) => g.genre);
  const worstGenres = genreData
    .filter((g) => g.score <= 50)
    .map((g) => g.genre);

  const favoriteMovies = [
    {
      id: "1",
      title: "인생은 아름다워",
      posterUrl:
        "https://readdy.ai/api/search-image?query=movie%20poster%20life%20is%20beautiful&width=150&height=220&seq=1",
    },
    {
      id: "2",
      title: "쇼생크 탈출",
      posterUrl:
        "https://readdy.ai/api/search-image?query=movie%20poster%20The%20Shawshank%20Redemption&width=150&height=220&seq=2",
    },
    {
      id: "3",
      title: "포레스트 검프",
      posterUrl:
        "https://readdy.ai/api/search-image?query=movie%20poster%20Forrest%20Gump&width=150&height=220&seq=3",
    },
    {
      id: "4",
      title: "타이타닉",
      posterUrl:
        "https://readdy.ai/api/search-image?query=movie%20poster%20Titanic&width=150&height=220&seq=4",
    },
    {
      id: "5",
      title: "기생충",
      posterUrl:
        "https://readdy.ai/api/search-image?query=Korean%20movie%20parasite%20poster%20with%20modern%20minimalist%20dark%20background%20showcasing%20the%20movie%20poster%20design%20with%20clean%20composition%20and%20professional%20lighting&width=200&height=300&seq=weekly1&orientation=portrait",
    },
  ];

  // Spider Chart용 SVG 좌표 계산
  const createSpiderChartPath = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;

    let pathData = "";

    genreData.forEach((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const normalizedScore = item.score / 100;
      const x = centerX + Math.cos(angle) * radius * normalizedScore;
      const y = centerY + Math.sin(angle) * radius * normalizedScore;

      if (index === 0) {
        pathData += `M ${x} ${y}`;
      } else {
        pathData += ` L ${x} ${y}`;
      }
    });

    pathData += " Z";
    return pathData;
  };

  // 격자선 생성
  const createGridLines = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;
    const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

    const lines: ReactElement[] = [];

    gridLevels.forEach((level, levelIndex) => {
      let pathData = "";
      for (let i = 0; i <= genreData.length; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius * level;
        const y = centerY + Math.sin(angle) * radius * level;

        if (i === 0) {
          pathData += `M ${x} ${y}`;
        } else {
          pathData += ` L ${x} ${y}`;
        }
      }
      lines.push(
        <path
          key={`circle-${levelIndex}`}
          d={pathData}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      );
    });

    genreData.forEach((_, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      lines.push(
        <line
          key={`line-${index}`}
          x1={centerX}
          y1={centerY}
          x2={x}
          y2={y}
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      );
    });

    return lines;
  };

  // 장르 라벨 위치 계산
  const getGenreLabels = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 95;
    const angleStep = (2 * Math.PI) / genreData.length;

    return genreData.map((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      return (
        <text
          key={item.genre}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-xs fill-gray-700"
        >
          {item.genre}
        </text>
      );
    });
  };

  const handleWishlist = () => navigate("/mypage/wishlist");
  const handleEditProfile = () => navigate("/mypage/edit");
  const handleMovieClick = (movieId: string) => navigate(`/movie/${movieId}`);
  const handleProfileSave = () => navigate("/mypage/edit");
  const handleUpdateProfile = () => navigate("/mypage/edit");

  return (
    <div className="bg-white items-center">
      <PageHeader title="마이페이지" onBackClick={() => navigate(-1)} />
      <div className="max-w-4xl mx-auto px-4 py-4 pt-[80px]">
        {/* 상단 버튼들 */}
        <div className="flex justify-between items-center mb-6 max-w-2xl mx-auto">
          {/* 왼쪽 : 프로필 갱신하기 */}
          <button
            onClick={handleUpdateProfile}
            className="w-auto text-sm text-white py-1 px-2 rounded-md bg-custom-red hover:bg-custom-redhover transition"
          >
            프로필 갱신하기
          </button>

          {/* 오른쪽 : 두 개 버튼 묶음 */}
          <div className="flex space-x-3">
            <button
              onClick={handleWishlist}
              className="flex items-center gap-2 w-auto py-1 px-2 text-custom-darkgray hover:text-bold hover:text-custom-black transition"
            >
              내 영화 목록
              <i className="ri-bookmark-line text-lg"></i>
            </button>

            <button
              onClick={handleEditProfile}
              className="flex items-center gap-2 w-auto py-1 px-2 text-custom-darkgray hover:text-bold hover:text-custom-black transition"
            >
              프로필 수정하기
              <i className="ri-edit-2-line text-lg"></i>
            </button>
          </div>
        </div>

        {/* 통합 프로필 카드 → ProfileCard로 대체 */}
        <ProfileCard
          userProfile={userProfile}
          ratingDistribution={ratingDistribution}
          genreData={genreData}
          bestGenres={bestGenres}
          worstGenres={worstGenres}
          createSpiderChartPath={createSpiderChartPath}
          createGridLines={createGridLines}
          getGenreLabels={getGenreLabels}
        />
        <div className="max-w-2xl mx-auto">
          <Button
            onClick={handleProfileSave}
            text="프로필 이미지 저장"
            variant="primary"
            className="w-full"
          />
        </div>

        <div className="mt-12 mx-4">
          <h3 className="text-lg font-bold mb-4">내가 좋아하는 영화</h3>
          <RowMovieList
            movies={favoriteMovies}
            onMovieClick={handleMovieClick}
          />
        </div>
      </div>
    </div>
  );
}
