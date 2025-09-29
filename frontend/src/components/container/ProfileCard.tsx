import React, { useMemo } from "react";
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

export default function ProfileCard({ userProfile, ratingDistribution, genreData, createSpiderChartPath, createGridLines, getGenreLabels, ratingCount }: ProfileCardProps) {
  const AXIS_ORDER = ["로맨스", "판타지/SF", "드라마", "코미디/가족", "다큐멘터리", "스릴러", "액션/모험"];

  type G = { genre: string; score: number };

  const normalize = (s: string) => s.replace(/\s+/g, "").replace(/\/|&/g, "/").toLowerCase();

  const ordered: G[] = useMemo(() => {
    return AXIS_ORDER.map((axisName) => {
      const hit = genreData.find((g) => normalize(g.genre) === normalize(axisName)) || null;
      return hit ?? { genre: axisName, score: 0 };
    });
  }, [genreData]);

  const N = AXIS_ORDER.length;
  const CENTER_X = 120;
  const CENTER_Y = 120;
  const R = 80; // 데이터 반경
  const LABEL_R = 90; // 라벨 반경

  const LABEL_X_OFFSET: Record<string, number> = {
    "판타지/SF": -16,
    "코미디/가족": -16,
    다큐멘터리: 16,
    "액션/모험": 16,
  };

  const LABEL_Y_OFFSET: Record<string, number> = {
    "판타지/SF": -10,
    "코미디/가족": 8,
    다큐멘터리: 8,
    "액션/모험": -10,
  };
  const angleForIndex = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / N;
  const polar = (r: number, a: number) => ({
    x: CENTER_X + Math.cos(a) * r,
    y: CENTER_Y + Math.sin(a) * r,
  });

  // 🔑 가장 높은 percentage 값 찾기
  const maxPercentage = Math.max(...ratingDistribution.map((item) => item.percentage));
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
  const { percent, neededForNext, band } = levelProgressInfo(ratingCount, userProfile.level);
  const profileComment = userProfile.personalityComment || "취향 검사 또는 영화 평가 후 프로필을 갱신해주세요.";

  return (
    <div className="rounded-lg py-6 mb-8">
      {/* 1. 프로필 정보 */}
      <div className="border rounded-xl p-6 bg-white">
        <div className="flex items-center mb-6">
          {/* 프로필 이미지 */}
          <div className="w-20 h-20 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
            <img src={userProfile.profileImage || defaultProfile} alt="프로필" className="w-full h-full object-cover object-top" />
          </div>
          {/* 닉네임 & 레벨 */}
          <div className="ml-6 w-full">
            <p className="text-custom-red font-bold text-sm"> Level {userProfile.level} </p>
            <h2 className="text-xl font-bold text-gray-900">{userProfile.nickname}</h2>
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
            <span key={index} className="text-custom-red text-xs bg-red-100 px-2 py-0.5  rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* 한줄평 */}
        <p className="text-gray-700 text-sm bg-gray-100 rounded-lg p-3">{profileComment}</p>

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
                  const relativeHeight = (item.percentage / maxPercentage) * 100;

                  return (
                    <div key={item.stars} className="flex flex-col items-center h-full flex-1 mx-1">
                      <div className="relative w-full h-full flex items-end">
                        <div className="w-full h-full rounded-t-md">
                          <div className={`absolute bottom-0 w-full rounded-t-md ${item.percentage === maxPercentage ? "bg-red-500" : "bg-red-200"}`} style={{ height: `${relativeHeight}%` }} />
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
                  (ratingDistribution.reduce((a, c) => a + c.stars * c.count, 0) / ratingDistribution.reduce((a, c) => a + c.count, 0)).toFixed(2)
                )}
              </p>
              <p className="text-sm text-gray-600">별점 평균</p>
            </div>
            <div>
              <p className="text-xl font-semibold">{ratingDistribution.reduce((a, c) => a + c.count, 0)}</p>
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

              {/* 데이터 영역 (Path) */}
              <path
                d={
                  "M " +
                  ordered
                    .map((item, i) => {
                      const a = angleForIndex(i);
                      const s = Math.max(0, Math.min(100, item.score)) / 100;
                      const p = polar(R * s, a);
                      return `${p.x},${p.y}`;
                    })
                    .join(" L ") +
                  " Z"
                }
                fill="rgba(255, 0, 0, 0.15)" // 256 → 255
                stroke="#f7a7a7"
                strokeWidth="1"
              />

              {/* 데이터 포인트 */}
              {ordered.map((item, i) => {
                const a = angleForIndex(i);
                const p = polar(LABEL_R, a);

                const ux = Math.cos(a),
                  uy = Math.sin(a);
                const anchor: "start" | "middle" | "end" = ux > 0.4 ? "start" : ux < -0.4 ? "end" : "middle";
                const baseline = uy > 0.4 ? "hanging" : uy < -0.4 ? "ideographic" : "middle";

                // x/y 둘 다 미세 조정
                const dx = LABEL_X_OFFSET[item.genre] ?? 0;
                const dy = LABEL_Y_OFFSET[item.genre] ?? 0;

                const x = p.x + dx;
                const y = p.y + dy;

                const maxScore = Math.max(...ordered.map((g) => g.score));
                const cls = item.score === maxScore ? "fill-red-600" : "fill-gray-600";

                return (
                  <text
                    key={item.genre}
                    x={x}
                    y={y}
                    textAnchor={anchor}
                    alignmentBaseline={baseline as any} // 또는 dominantBaseline
                    className={`text-xs font-medium ${cls}`}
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
                  <span className="text-sm font-bold text-custom-red tracking-wide">BEST</span> <span className="text-xs text-gray-600 mt-1"></span>{" "}
                  <span className="text-custom-black font-medium mt-1">{bestGenres.join(", ")}</span>
                </div>
                {/* WORST 영역 */}
                <div className="flex flex-col">
                  {" "}
                  <span className="text-sm font-bold text-custom-darkgray tracking-wide">WORST</span> <span className="text-xs text-gray-600 mt-1"></span>{" "}
                  <span className="text-custom-black font-medium mt-1">{worstGenres.join(", ")}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
