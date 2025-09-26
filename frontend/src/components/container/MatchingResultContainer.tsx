import { type ReactElement } from "react";
import MatchingDistanceSection from "../section/MatchingDistanceSection";
import GenreSection from "../section/GenreSection";
import defaultProfile from "@/assets/common/profile-default.png";
import { personalizeInfo } from "../section/MatchingCommentSection";
import { useMemo } from "react";


interface GenreData {
  genre: string;
  score: number;
}

interface UserProfile {
  nickname: string;
  email: string;
  profileUrl: string;
  hashtags: string[];
  personalityComment: string;
  genreData: { genre: string; score: number }[];
}

interface MatchingResultContainerProps {
  user2: string;
  userGenreData: GenreData[];
  friendGenreData: GenreData[];
  bestGenres: string[];
  worstGenres: string[];
  createSpiderChartPath: (genreData: GenreData[], color: string) => string;
  createGridLines: () => ReactElement[];
  getGenreLabels: () => ReactElement[];
  info: string;
  currentUserEmail: string;
  currentUserProfile: UserProfile;
  friendProfile: UserProfile;
  /** ✅ 추가: 결과 페이지에서 계산한 취향 거리(0~100m) */
  distanceM: number;
  className?: string;
}

/**
 * 궁합 결과 컨테이너 (데이터는 모두 props로 전달받음)
 */
export default function MatchingResultContainer({
  user2,
  userGenreData,
  friendGenreData,
  bestGenres,
  worstGenres,
  createSpiderChartPath,
  createGridLines,
  getGenreLabels,
  info,
  currentUserEmail,
  currentUserProfile,
  friendProfile,
  distanceM,
  className = "",
}: MatchingResultContainerProps) {
  // 거리(m) 기준 카피
  const getCompatibility = (m: number) => {
    if (m <= 10) {
      return {
        title: "취향 복제인간 🤖🍿",
        description:
          "영화 취향이 완벽히 겹쳐요. 뭘 봐도 둘 다 찰떡 만족!",
      };
    }
    if (m <= 25) {
      return {
        title: "영화 찐친 👯",
        description:
          "대부분의 영화에서 잘 통합니다. 같이 보면 늘 즐거워요.",
      };
    }
    if (m <= 50) {
      return {
        title: "취향 교집합 👍",
        description:
          "겹치는 취향이 꽤 있어요. 서로의 취향을 넓히기에도 좋아요.",
      };
    }
    if (m <= 75) {
      return {
        title: "가위바위보 필수 ✊✋✌️",
        description:
          "겹치지 않는 취향도 많아요. 오늘 선택은 협의가 필요!",
      };
    }
    return {
      title: "취향 평행우주 🌌",
      description:
        "정반대 취향! 대신 새로운 영화 세계를 만날 기회죠.",
    };
  };

  const personalizedInfo = useMemo(
    () =>
      personalizeInfo(
        info ?? "",
        currentUserProfile?.nickname || "사용자 A",
        friendProfile?.nickname || "사용자 B"
      ),
    [info, currentUserProfile?.nickname, friendProfile?.nickname]
  );


  const compatibility = getCompatibility(distanceM);

  return (
    <div className={`bg-white border rounded-xl p-6 mb-8 shadow-sm ${className}`}>
      <h1 className="text-xl font-bold text-gray-900 text-center mb-2">
        {compatibility.title}
      </h1>

      {/* 프로필 */}
      <div className="flex justify-center items-center space-x-4 mt-6 mb-6">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
            <img
              src={currentUserProfile.profileUrl || defaultProfile}
              alt="내 프로필"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-sm font-semibold">{currentUserProfile.nickname}</span>
        </div>

        <div className="text-2xl text-gray-500">❤️</div>

        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
            <img
              src={friendProfile.profileUrl || defaultProfile}
              alt="친구 프로필"
              className="w-full h-full object-cover"
            />
          </div>
          
          <span className="text-sm font-semibold">{friendProfile.nickname}</span>
        </div>
      </div>

      {personalizedInfo && (
        <p className="bg-[#F5F5F5] rounded-lg md:px-10 px-6 py-6 text-[#888888] text-center mb-8">
          {personalizedInfo}
        </p>
      )}
      
      <div className="border bg-[#D9D9D9] mb-6"></div>

      <h3 className="text-lg font-bold text-gray-900 mb-2">너와 나의 취향 거리</h3>

      {/* ✅ 실제 거리 사용 */}
      <MatchingDistanceSection score={distanceM} />

      <p className="bg-[#F5F5F5] rounded-lg md:px-10 px-6 py-6 text-[#888888] text-center mb-8">
        {compatibility.description}
      </p>


      {/* 장르 분포 */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mt-6 mb-4">장르 궁합 차트</h3>

        <div className="flex justify-center mb-4">
          <svg width="200" height="200">
            {createGridLines()}

            {/* 친구 → 뒤에 */}
            <path
              d={createSpiderChartPath(friendGenreData, "#f7a7a7")}
              fill="rgba(256, 0, 0, 0.15)"
              stroke="#f7a7a7"
              strokeWidth="1"
            />
            {/* 나 → 앞에 */}
            <path
              d={createSpiderChartPath(userGenreData, "#3b82f6")}
              fill="rgba(0, 0, 256, 0.15)"
              stroke="#3b82f6"
              strokeWidth="1"
            />

            {getGenreLabels()}
          </svg>
        </div>

        <div className="flex justify-center space-x-6 mb-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-700">나</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-700">{user2}</span>
          </div>
        </div>

        <GenreSection bestGenres={bestGenres} worstGenres={worstGenres} />
      </div>
    </div>
  );
}
