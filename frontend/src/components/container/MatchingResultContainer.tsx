// frontend/src/components/container/MatchingResultContainer.tsx

import { type ReactElement } from "react";
import MatchingDistanceSection from "../section/MatchingDistanceSection";
import GenreSection from "../section/GenreSection";

interface GenreData {
  genre: string;
  score: number;
}

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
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
  info: string; // New prop
  currentUserEmail: string; // New prop
  currentUserProfile: UserProfile; // New prop
  friendProfile: UserProfile; // New prop
  className?: string;
}

/**
 * 궁합 결과를 표시하는 컨테이너 컴포넌트
 *
 * @description
 * 두 사용자 간의 궁합 결과를 종합적으로 표시하는 컨테이너입니다.
 * 궁합도, 장르 분포 차트, Best/Worst 장르를 포함합니다.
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
  className = "",
}: MatchingResultContainerProps) {
  // matchScore에 따른 영화 취향 궁합 제목 + 본문 생성
  const getCompatibility = (score: number) => {
    if (score === 0) {
      return {
        title: "취향 복제인간 🤖🍿",
        description:
          "영화 취향이 완벽히 겹쳐요. 사실상 같은 뇌를 공유하는 수준! 뭘 봐도 둘 다 찰떡 만족 🍿",
      };
    }
    if (score <= 25) {
      return {
        title: "영화 찐친 👯",
        description:
          "거의 모든 영화에서 통합니다. '야 그거 나도 좋아해!'가 자동으로 튀어나올 단계 😏",
      };
    }
    if (score <= 50) {
      return {
        title: "취향 교집합 👍",
        description:
          "겹치는 영화가 꽤 많아요. 같이 보면 신나는 공통 취향, 가끔은 서로 새로운 영화 맛보기!",
      };
    }
    if (score <= 75) {
      return {
        title: "가위바위보 필수 ✊✋✌️",
        description:
          "겹치는 영화보다 다른 게 더 많아요. 뭐 볼지는 결국 가위바위보로 결정해야 할지도 🎲",
      };
    }
    return {
      title: "취향 평행우주 🌌",
      description:
        "완전 정반대 취향! 하지만 가끔은 이렇게 극과 극이 만나야 새로운 영화 세계가 열리기도 해요 🚀",
    };
  };

  // 사용 예시
  const matchscore = 50;
  const compatibility = getCompatibility(matchscore);

  return (
    // 총평
    <div
      className={`bg-white border rounded-xl p-6 mb-8 shadow-sm ${className}`}
    >
      <h1 className="text-xl font-bold text-gray-900 text-center mb-2">
        {compatibility.title}
      </h1>

      {/* 이미지 */}
      <div className="flex justify-center items-center space-x-4 mt-6 mb-6">
        {/* Current User */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
            <img
              src={currentUserProfile.profileImage}
              alt="내 프로필"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-sm font-semibold">
            {currentUserProfile.nickname}
          </span>
        </div>

        {/* Compatibility Icon */}
        <div className="text-2xl text-gray-500">❤️</div>

        {/* Friend */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full overflow-hidden mb-2">
            <img
              src={friendProfile.profileImage}
              alt="친구 프로필"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-sm font-semibold">
            {friendProfile.nickname}
          </span>
        </div>
      </div>

      {info && <p className="text-center text-gray-600 mb-6">{info}</p>}

      {/* 구분선 */}
      <div className="border border-custom-darkgray mb-6"></div>

      <h3 className="text-lg font-bold text-gray-900 mb-4">너와 나의 취향 거리</h3>

      {/* 섹션 1: 너와 나의 거리 */}
      <MatchingDistanceSection score={matchscore} />

      {/* 궁합 한줄평 */}
      <p className="bg-gray-200 rounded-lg p-2 text-gray-700 text-center mb-8">{compatibility.description}</p>

      {/* 섹션 2: 장르 분포 */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mt-6 mb-4">장르 궁합 차트</h3>

        {/* Spider Chart */}
        <div className="flex justify-center mb-4">
          <svg width="200" height="200">
            {createGridLines()}

            {/* 친구 데이터 (뒤에 그려서 겹침 효과) */}
            <path
              d={createSpiderChartPath(friendGenreData, "#f7a7a7")}
              fill="rgba(256, 0, 0, 0.15)"
              stroke="#f7a7a7"
              strokeWidth="1"
            />

            {/* 내 데이터 (앞에 그려서 겹침 효과) */}
            <path
              d={createSpiderChartPath(userGenreData, "#3b82f6")}
              fill="rgba(0, 0, 256, 0.15)"
              stroke="#3b82f6"
              strokeWidth="1"
            />

            {getGenreLabels()}
          </svg>
        </div>

        {/* 범례 */}
        <div className="flex justify-center space-x-6 mb-4">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-700">나</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-amber-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-700">{user2}</span>
          </div>
        </div>

        {/* Best/Worst 장르 */}
        <GenreSection bestGenres={bestGenres} worstGenres={worstGenres} />
      </div>
    </div>
  );
}
