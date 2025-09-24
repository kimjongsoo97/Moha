// frontend/src/pages/matching/MatchingProfile.tsx

import { useState, useEffect, type ReactElement } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import RowMovieSection from "../../components/section/RowMovieSection";
import ProfileCard from "../../components/container/ProfileCard";
import Button from "../../components/common/Button";
import { getProfile } from "@/apis/chemistryApi";

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  hashtags: string[];
  personalityComment: string;
  level: number;
}

export default function MatchingProfile() {
  const navigate = useNavigate();
  const location = useLocation();

  // URL에서 사용자 이메일 읽기
  const searchParams = new URLSearchParams(location.search);
  const userEmail = searchParams.get("user");

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // 추가 데이터
  const [ratingDistribution, setRatingDistribution] = useState<any[]>([]);
  const [ratingCount, setRatingCount] = useState(0);
  const [genreData, setGenreData] = useState<
    { genre: string; score: number }[]
  >([]);
  const [favoriteMovies, setFavoriteMovies] = useState<
    { movieId: string; title: string; posterUrl: string }[]
  >([]);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userEmail) {
        setLoading(false);
        return;
      }
      try {
        const response = await getProfile(userEmail);
        const otherUser = response.data?.data?.otherUser;
        // console.log(otherUser)

        if (otherUser) {
          // 기본 프로필
          const user: UserProfile = {
            nickname: otherUser.nickname,
            email: userEmail,
            profileImage: otherUser.profileUrl || "",
            hashtags: otherUser.hashtags || [],
            personalityComment: otherUser.oneLiner || "",
            level: otherUser.level || 0,
          };
          setUserProfile(user);

          // ⭐ ratings → ratingDistribution 변환
          if (otherUser.ratings?.histogram) {
            const distribution = otherUser.ratings.histogram.map((h: any) => ({
              stars: h.score,
              count: h.count,
              percentage:
                otherUser.ratings.total > 0
                  ? (h.count / otherUser.ratings.total) * 100
                  : 0,
            }));
            setRatingDistribution(distribution);
          }

          if (otherUser.ratings) {
            setRatingCount(ratingCount);
          }

          // 📊 userGenre → genreData 변환 (0~10 점수 → % 변환)
          if (otherUser.userGenre) {
            const genres = Object.entries(otherUser.userGenre).map(
              ([genre, score]) => ({
                genre,
                score: (score as number) * 10,
              })
            );
            setGenreData(genres);
          }

          // 🎬 items → favoriteMovies 변환
          if (otherUser.items) {
            const movies = otherUser.items.map((m: any) => ({
              movieId: m.movieId,
              title: m.title,
              posterUrl: m.posterPath,
            }));
            setFavoriteMovies(movies);
          }
        }
      } catch (err) {
        // console.error("프로필 불러오기 실패:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userEmail]);

  // Spider Chart 계산
  const createSpiderChartPath = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;

    let pathData = "";
    genreData.forEach((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const normalized = item.score / 100;
      const x = centerX + Math.cos(angle) * radius * normalized;
      const y = centerY + Math.sin(angle) * radius * normalized;
      pathData += index === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
    });
    return pathData + " Z";
  };

  const createGridLines = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 80;
    const angleStep = (2 * Math.PI) / genreData.length;
    const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

    const lines: ReactElement[] = [];
    gridLevels.forEach((level, i) => {
      let path = "";
      for (let j = 0; j <= genreData.length; j++) {
        const angle = j * angleStep - Math.PI / 2;
        const x = centerX + Math.cos(angle) * radius * level;
        const y = centerY + Math.sin(angle) * radius * level;
        path += j === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
      }
      lines.push(
        <path
          key={`circle-${i}`}
          d={path}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      );
    });

    genreData.forEach((_, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      lines.push(
        <line
          key={`line-${i}`}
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

  const getGenreLabels = () => {
    const centerX = 120;
    const centerY = 120;
    const radius = 95;
    const angleStep = (2 * Math.PI) / genreData.length;

    return genreData.map((item, i) => {
      const angle = i * angleStep - Math.PI / 2;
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

  const handleMovieClick = (movieId: string) => navigate(`/movie/${movieId}`);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">프로필을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">사용자를 찾을 수 없습니다</p>
          <Button
            onClick={() => navigate("/matching")}
            text="검색으로 돌아가기"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-custom-white pt-16 w-full">
      <PageHeader title="친구 프로필" />

      <div className="mx-auto px-4 pb-20 w-full">
        {/* 프로필 카드 */}
        <ProfileCard
          userProfile={userProfile}
          ratingDistribution={ratingDistribution}
          genreData={genreData}
          // bestGenres={genreData.filter((g) => g.score >= 80).map((g) => g.genre)}
          // worstGenres={genreData.filter((g) => g.score <= 50).map((g) => g.genre)}
          createSpiderChartPath={createSpiderChartPath}
          createGridLines={createGridLines}
          getGenreLabels={getGenreLabels}
          ratingCount={ratingCount}
        />

        {/* 궁합 보기 버튼 */}
        <div className="sticky bottom-20 z-40 px-4 py-4 flex justify-center">
          <Button
            onClick={() =>
              userEmail && navigate(`/matching/input/${userEmail}`)
            }
            text="이 친구와 궁합보기"
            className="bg-red-500 text-white rounded-full py-3 text-lg font-semibold hover:bg-red-600 transition-colors"
          />
        </div>

        {/* 친구가 좋아하는 영화 리스트 */}

        {favoriteMovies.length > 0 && (
          <div>
            <RowMovieSection
              className="mt-12"
              title={`${userProfile.nickname}이(가) 좋아하는 영화`}
              movies={favoriteMovies}
              onMovieClick={handleMovieClick}
            />
          </div>
        )}
      </div>
    </div>
  );
}
