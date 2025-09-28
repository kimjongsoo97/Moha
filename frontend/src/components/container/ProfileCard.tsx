import React from "react";
import ProgressBar from "../section/ProgressBar";
import defaultProfile from "@/assets/profile-default.png";
import { levelProgressInfo } from "@/types/user/LevelHelper";

interface ProfileCardProps {
  userProfile: {
    profileImage: string;
    nickname: string;
    hashtags: string[];
    personalityComment: string;
    level: number;
  };
  ratingDistribution: {
    stars: number;
    count: number;
    percentage: number;
  }[];
  genreData: {
    genre: string;
    score: number;
  }[];
  ratingCount: number;
  createSpiderChartPath: () => string;
  createGridLines: () => JSX.Element[];
  getGenreLabels: () => JSX.Element[];
}

export default function ProfileCard({
  userProfile,
  ratingDistribution,
  genreData,
  createSpiderChartPath,
  createGridLines,
  getGenreLabels,
  ratingCount,
}: ProfileCardProps) {
  // 🔑 가장 높은 percentage 값 찾기
  const maxPercentage = Math.max(
    ...ratingDistribution.map((item) => item.percentage)
  );
  // 🔑 BEST / WORST 계산
  const scores = genreData.map((item) => item.score);
  const maxScore = Math.max(...scores);
  const minScore = Math.min(...scores);

  const bestGenres = genreData
    .filter((item) => item.score === maxScore)
    .map((item) => item.genre)
    .slice(0, 1);

  const worstGenres = genreData
    .filter((item) => item.score === minScore)
    .map((item) => item.genre)
    .slice(0, 1);

  const totalGenreScore = genreData.reduce((acc, cur) => acc + cur.score, 0);
  const level = userProfile.level;
  const { percent, neededForNext, band } = levelProgressInfo(
    ratingCount,
    userProfile.level
  );
  const profileComment =
    userProfile.personalityComment ||
    "취향 검사 또는 영화 평가 후 프로필을 갱신해주세요.";

  return (
    <div className="rounded-lg py-6 mb-8">
      {/* 1. 프로필 정보 */}
      <div className="border rounded-xl p-6 bg-white">
        <div className="flex items-center mb-6">
          {/* 프로필 이미지 */}
          <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
            <img
              src={userProfile.profileImage || defaultProfile}
              alt="프로필"
              className="w-full h-full object-cover object-top"
            />
          </div>
          {/* 닉네임 & 레벨 */}
          <div className="ml-6 w-full">
            <p className="text-custom-red font-bold text-sm">
              {" "}
              Level {userProfile.level}{" "}
            </p>
            <h2 className="text-xl font-bold text-gray-900">
              {userProfile.nickname}
            </h2>
            <div className=" mt-6">
              <ProgressBar
                current={ratingCount - band.prevRequired} // 현재 레벨 구간 내 진행량
                total={band.nextRequired - band.prevRequired} // 현재 레벨에서 다음 레벨까지 필요량
                showNumbers={false} // 숫자 표시 여부
                heightClass="h-3"
              />
            </div>
          </div>
        </div>

        {/* 태그들 */}
        <div className="flex flex-wrap gap-2 mb-4">
          {userProfile.hashtags.map((tag, index) => (
            <span
              key={index}
              className="text-custom-red text-xs bg-red-100 px-2 py-0.5  rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 한줄평 */}
        <p className="text-gray-700 text-sm bg-gray-100 rounded-lg p-3">
          {profileComment}
        </p>

        {/* 구분선 */}
        <div className="border-t border-custom-lightgray my-6"></div>
        {/* ⭐ 평점 분포 영역 */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4">평점 분포</h3>
          {/* 히스토그램 컨테이너 */}
          <div className="w-full px-4">
            {/* ▶ 막대 + 경계선 영역 */}
            <div className="flex items-end h-48 border-b-2 border-custom-lightgray justify-between w-full">
              {ratingDistribution
                .slice()
                .sort((a, b) => a.stars - b.stars)
                .map((item) => {
                  const relativeHeight =
                    (item.percentage / maxPercentage) * 100;

                  return (
                    <div
                      key={item.stars}
                      className="flex flex-col items-center h-full flex-1 mx-1"
                    >
                      <div className="relative w-full h-full flex items-end">
                        <div className="w-full h-full rounded-t-md">
                          <div
                            className={`absolute bottom-0 w-full rounded-t-md ${
                              item.percentage === maxPercentage
                                ? "bg-red-500"
                                : "bg-red-200"
                            }`}
                            style={{ height: `${relativeHeight}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* ✅ 숫자 레이블: border-b 선 아래 */}
            {/* <div className="flex justify-between w-full mt-2">
              {ratingDistribution
                .slice()
                .sort((a, b) => a.stars - b.stars)
                // 정수 값만 필터링
                .filter((item) => Number.isInteger(item.stars))
                .map((item) => (
                  <span
                    key={`label-${item.stars}`}
                    className="text-xs text-gray-700 flex-1 text-center"
                  >
                    {item.stars}
                  </span>
                ))}
            </div> */}
          </div>

          {/* 평균/총 개수 표시 */}
          <div className="flex justify-between max-w-md mx-auto mt-4 text-center px-4">
            <div>
              <p className="text-xl font-semibold">
                {ratingDistribution.reduce((a, c) => a + c.count, 0) === 0 ? (
                  <span className="text-custom-red">0</span>
                ) : (
                  (
                    ratingDistribution.reduce(
                      (a, c) => a + c.stars * c.count,
                      0
                    ) / ratingDistribution.reduce((a, c) => a + c.count, 0)
                  ).toFixed(2)
                )}
              </p>
              <p className="text-sm text-gray-600">별점 평균</p>
            </div>
            <div>
              <p className="text-xl font-semibold">
                {ratingDistribution.reduce((a, c) => a + c.count, 0)}
              </p>
              <p className="text-sm text-gray-600">평가 개수</p>
            </div>
          </div>
        </div>

        {/* 장르 선호도 - Spider Chart */}
        <div>
          <h3 className="text-lg font-bold pt-4 mb-4 ">선호 장르 차트</h3>
          <div className="bg-white rounded-lg p-4 flex flex-col items-center">
            {/* Spider Chart */}
            <svg width="250" height="250" className="mb-4">
              {/* 격자선 */}
              {createGridLines()}

              {/* 데이터 영역 */}
              <path
                d={createSpiderChartPath()}
                fill="rgba(256, 0, 0, 0.15)"
                stroke="#f7a7a7"
                strokeWidth="1"
              />

              {/* 데이터 포인트 */}
              {genreData.map((item, index) => {
                const centerX = 120;
                const centerY = 120;
                const radius = 80;
                const angleStep = (2 * Math.PI) / genreData.length;
                const angle = index * angleStep - Math.PI / 2;
                const normalizedScore = item.score / 100;
                const x = centerX + Math.cos(angle) * radius * normalizedScore;
                const y = centerY + Math.sin(angle) * radius * normalizedScore;

                return (
                  <circle key={item.genre} cx={x} cy={y} r="1" fill="#f7a7a7" />
                );
              })}

              {/* 장르 라벨 */}

              {genreData.map((item, index) => {
                const centerX = 125;
                const centerY = 120;
                const radius = 105; // 라벨 위치를 약간 바깥쪽으로
                const angleStep = (2 * Math.PI) / genreData.length;
                const angle = index * angleStep - Math.PI / 2;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;

                const maxScore = Math.max(...genreData.map((g) => g.score));

                return (
                  <text
                    key={item.genre}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    alignmentBaseline="middle"
                    className={`text-xs font-medium ${
                      item.score === maxScore ? "fill-red-600" : "fill-gray-600"
                    }`} // ### 여기서 색상 조건부 적용
                  >
                    {item.genre}
                  </text>
                );
              })}
            </svg>

            {totalGenreScore == 0 ? (
              <p>프로필을 갱신해주세요 </p>
            ) : (
              <div className="flex justify-between w-full max-w-xs mx-auto text-center">
                {" "}
                {/* BEST 영역 */}
                <div className="flex flex-col">
                  {" "}
                  <span className="text-sm font-bold text-custom-red tracking-wide">
                    BEST
                  </span>{" "}
                  <span className="text-xs text-gray-600 mt-1"></span>{" "}
                  <span className="text-custom-black font-medium mt-1">
                    {bestGenres.join(", ")}
                  </span>
                </div>
                {/* WORST 영역 */}
                <div className="flex flex-col">
                  {" "}
                  <span className="text-sm font-bold text-custom-darkgray tracking-wide">
                    WORST
                  </span>{" "}
                  <span className="text-xs text-gray-600 mt-1"></span>{" "}
                  <span className="text-custom-black font-medium mt-1">
                    {worstGenres.join(", ")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
