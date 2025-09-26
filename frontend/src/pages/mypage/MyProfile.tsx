// frontend/src/pages/mypage/MyProfile.tsx

import { type ReactElement, useEffect, useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ProfileCard from "../../components/container/ProfileCard";
import Button from "../../components/common/Button";
import PageHeader from "../../components/layout/PageHeader";
import RowMovieSection from "@/components/section/RowMovieSection";
import RowMovieSkeleton from "@/components/common/skeleton/RowMovieSkeleton";
import ProfileSkeleton from "@/components/common/skeleton/ProfileSkeleton";
import { getMyProfile, analysisProfile } from "@/apis/profileApi";
import html2canvas from 'html2canvas';
import { useConfirm } from "../../components/common/ConfirmContext";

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
  const { alert, toast } = useConfirm();
  const [loading, setLoading] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [userData, setUserData] = useState<any | null>(null);
  const profileCardRef = useRef<HTMLDivElement>(null);

  // 🔹 1️⃣ 재사용 가능한 fetch 함수
  const fetchMyProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getMyProfile();
      if (res.data.success) {
        setUserData(res.data.data);
        console.log("userData", res.data.data);
      }
    } catch (e) {
      console.log("프로필 로드 실패", e);
      navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // 🔹 2️⃣ 최초 로딩 시 한 번만 실행
  useEffect(() => {
    fetchMyProfile();
  }, [fetchMyProfile]);

  if (loading) return <ProfileSkeleton />;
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
  
  // 프로필 이미지 저장 함수
  const handleProfileSave = async () => {
    if (!profileCardRef.current) {
      await alert('캡처할 영역을 찾을 수 없습니다.');
      return;
    }

    // 로딩 시작
    setIsCapturing(true);

    try {
      // DOM 렌더링을 위한 대기 시간
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // 레이아웃 강제 안정화 및 스타일 고정
      const element = profileCardRef.current;
      element.style.transform = 'translateZ(0)';
      element.style.position = 'relative';
      element.style.top = '0';
      element.style.left = '0';
      element.style.margin = '0';
      element.style.padding = element.style.padding || '0';
      
      // 모든 텍스트 요소의 line-height 고정
      const textElements = element.querySelectorAll('*');
      textElements.forEach((el: any) => {
        if (el.style) {
          el.style.lineHeight = el.style.lineHeight || 'normal';
          el.style.verticalAlign = 'baseline';
        }
      });
      
      // 해시태그 텍스트만 위로 조정
      const hashtagElements = element.querySelectorAll('[class*="bg-red"], [class*="bg-pink"], span');
      hashtagElements.forEach((el: any) => {
        if (el.textContent && el.textContent.includes('#')) {
          el.style.transform = 'translateY(-3px)';
          el.style.display = 'inline-block';
        }
      });
      
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // html2canvas로 ProfileCard 영역 캡처
      const canvas = await html2canvas(profileCardRef.current, {
        backgroundColor: '#ffffff',
        scale: 1,
        useCORS: true,
        allowTaint: true,
        scrollX: 0,
        scrollY: 0,
        x: 0,
        y: 0,
        ignoreElements: (element) => {
          // 외부 이미지만 제외
          if (element.tagName === 'IMG') {
            const img = element as HTMLImageElement;
            if (img.src && !img.src.startsWith(window.location.origin) && !img.src.startsWith('data:') && !img.src.startsWith('blob:')) {
              console.log('외부 이미지 제외:', img.src);
              return true;
            }
          }
          return false;
        }
      });
      
      const dataUrl = canvas.toDataURL('image/png', 0.9);

      // 이미지를 다운로드
      const timestamp = Date.now();
      const randomNum = Math.floor(Math.random() * 10000);
      const filename = `mohaprofile_${timestamp}_${randomNum}.png`;
      
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      link.click();

      // 성공 알림
      toast(undefined, "프로필 이미지가 성공적으로 저장되었습니다!", 2500);
      // await alert('프로필 이미지가 성공적으로 저장되었습니다!');

    } catch (error) {
      console.error('이미지 캡처 중 오류가 발생했습니다:', error);
      
      // 폴백: Web Share API 시도
      try {
        if (navigator.share) {
          await navigator.share({
            title: '마이 프로필',
            text: `${userData.nickname}님의 프로필을 확인해보세요!`,
            url: window.location.href
          });
        } else {
          // Web Share API를 지원하지 않는 경우 URL 복사
          await navigator.clipboard.writeText(window.location.href);
        }
      } catch (fallbackError) {
        // 마지막 폴백: 에러 알림
        await alert('이미지 저장 중 문제가 발생했습니다.');
      }
    } finally {
      // 로딩 상태 해제
      setIsCapturing(false);
    }
  };
  // 프로필 갱신 함수
  const handleUpdateProfile = async () => {
    try {
      setLoading(true);
      const res = await analysisProfile();
      if (res.data.success) {
        // 재분석이 끝났으면 프로필을 다시 조회
        await fetchMyProfile();
        // await alert("프로필이 갱신되었습니다.");
        toast(undefined, "프로필이 갱신되었습니다.", 2500);
      } else {
        await alert("프로필 갱신 실패");
      }
    } catch (e) {
      console.error("프로필 갱신 에러", e);
      await alert("프로필 갱신 중 오류가 발생했습니다.");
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
            className="w-auto text-sm text-white py-1 px-2 rounded-md bg-custom-red hover:bg-custom-redhover transition disabled:bg-gray-400 disabled:cursor-not-allowed md:text-xs"
          >
            프로필 갱신
          </button>

          {/* 오른쪽 : 두 개 버튼 묶음 */}
          <div className="flex space-x-3">
            <button
              onClick={handleWishlist}
              className="flex text-sm items-center gap-2 w-auto py-1 px-2 text-custom-darkgray hover:text-bold hover:text-custom-black transition md:text-xs"
            >
              내 영화
              <i className="ri-bookmark-line text-lg md:text-md"></i>
            </button>

            <button
              onClick={handleEditProfile}
              className="flex text-sm items-center gap-2 w-auto py-1 px-2 text-custom-darkgray hover:text-bold hover:text-custom-black transition md:text-xs"
            >
              프로필 수정
              <i className="ri-edit-2-line text-lg md:text-md"></i>
            </button>
          </div>
        </div>
        {/* 통합 프로필 카드 → ProfileCard로 대체 */}
        <div ref={profileCardRef}>
          <ProfileCard
            userProfile={userProfile}
            ratingDistribution={ratingDistribution}
            genreData={genreData}
            createSpiderChartPath={createSpiderChartPath}
            createGridLines={createGridLines}
            getGenreLabels={getGenreLabels}
            ratingCount={ratingCount}
          />
        </div>

        <div className="my-12">
          {isCapturing ? (
            <div className="h-14 w-full text-lg py-3 px-8 rounded-lg font-bold transition-colors whitespace-nowrap bg-custom-red text-white opacity-80 cursor-not-allowed flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
              이미지 저장 중...
            </div>
          ) : (
            <Button
              onClick={handleProfileSave}
              text="프로필 이미지 저장"
              variant="primary"
            />
          )}
        </div>
        <div>
          {favoriteMovies.length > 0 ? (
            <RowMovieSection
              title={`${userData.nickname}님이 좋아하는 영화`}
              movies={favoriteMovies}
              onMovieClick={handleMovieClick}
            />
          ) : (
            <RowMovieSkeleton title={`${userData.nickname}님이 좋아하는 영화`} />
          )}
        </div>
      </div>
    </div>
  );
}
