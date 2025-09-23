// frontend/src/pages/mypage/MyProfile.tsx

import { type ReactElement, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import ProfileCard from "../../components/container/ProfileCard";
import Button from "../../components/common/Button";
import PageHeader from "../../components/layout/PageHeader";
import RowMovieSection from "@/components/section/RowMovieSection";
import { getMyProfile, analysisProfile } from "@/apis/profileApi";

interface UserData {
  nickname: string;
  profileUrl: string;
  oneLiner: string;
  hashtags: Record<string, boolean>;
  ratings: {
    total: number;
    histogram: { score: number; count: number }[];
  };
  userGenre: Record<string, number>;
  items: { movieId: number; title: string; posterPath: string }[];
  level: number;
}

export default function MyProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<any | null>(null);

  // 🔹 1️⃣ 재사용 가능한 fetch 함수
  const fetchMyProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMyProfile();
      if (res.data.success) {
        setUserData(res.data.data);
        // console.log("userData", res.data.data);
      }
    } catch (e) {
      // console.log("프로필 로드 실패", e);
      navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // 🔹 2️⃣ 최초 로딩 시 한 번만 실행
  useEffect(() => {
    fetchMyProfile();
  }, [fetchMyProfile]);

  if (loading) return <div className="p-4">로딩 중…</div>;
  if (!userData) return <div className="p-4">데이터가 없습니다.</div>;

  // 🔹 변환 로직
  const hashtags = Object.keys(userData.hashtags).filter(
    (tag) => userData.hashtags[tag]
  );

  const ratingDistribution = userData.ratings.histogram.map((h) => ({
    stars: h.score,
    count: h.count,
    percentage:
      userData.ratings.total > 0 ? (h.count / userData.ratings.total) * 100 : 0,
  }));

  const ratingCount = userData.ratings.total;

  const genreData = Object.entries(userData.userGenre).map(([g, s]) => ({
    genre: g,
    score: s * 10,
  }));

  const bestGenres = genreData.filter((g) => g.score >= 80).map((g) => g.genre);
  const worstGenres = genreData
    .filter((g) => g.score <= 50)
    .map((g) => g.genre);

  // Spider Chart용 SVG 좌표 계산
  const favoriteMovies = userData.items.map((item) => ({
    id: item.movieId.toString(),
    title: item.title,
    posterUrl: item.posterPath,
  }));

  const userProfile = {
    email: userData.email,
    profileImage: userData.profileUrl,
    nickname: userData.nickname,
    hashtags,
    personalityComment: userData.oneLiner,
    level: userData.level,
  };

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
  // 1️⃣ MyProfile 컴포넌트 안쪽
  const handleUpdateProfile = async () => {
    try {
      setLoading(true); // 로딩 스피너 표시 (선택)
      const res = await analysisProfile();
      if (res.data.success) {
        // 재분석이 끝났으면 프로필을 다시 조회
        await fetchMyProfile();
        alert("프로필이 갱신되었습니다.");
      } else {
        alert("프로필 갱신 실패");
      }
    } catch (e) {
      console.error("프로필 갱신 에러", e);
      alert("프로필 갱신 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  } catch (e) {
    // console.error("프로필 갱신 에러", e);
    alert("프로필 갱신 중 오류가 발생했습니다.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="bg-white w-full items-center px-4">
      <PageHeader title="마이페이지" onBackClick={() => navigate(-1)} />
      <div className="pt-[80px]">
        {/* 상단 버튼들 */}
        <div className="flex justify-between items-center mb-6">
          {/* 왼쪽 : 프로필 갱신하기 */}
          <button
            onClick={handleUpdateProfile}
            disabled={!userData?.canRefresh}
            className="w-auto text-sm text-white py-1 px-2 rounded-md bg-custom-red hover:bg-custom-redhover transition disabled:bg-gray-400 disabled:cursor-not-allowed"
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
          createSpiderChartPath={createSpiderChartPath}
          createGridLines={createGridLines}
          getGenreLabels={getGenreLabels}
          ratingCount={ratingCount}
        />

        <div className="my-12">
          <Button
            onClick={handleProfileSave}
            text="프로필 이미지 저장"
            variant="primary"
          />
        </div>
        {favoriteMovies.length > 0 && (
          <div>
            <RowMovieSection
              title={`${userData.nickname}님이 좋아하는 영화`}
              movies={favoriteMovies}
              onMovieClick={handleMovieClick}
            />
          </div>
        )}
      </div>
    </div>
  );
}
