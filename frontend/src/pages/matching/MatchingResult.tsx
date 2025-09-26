import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef, useState, type ReactElement } from "react";
import RowMovieSection from "../../components/section/RowMovieSection";
import MatchingResultContainer from "../../components/container/MatchingResultContainer";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import { postChemistry } from "@/apis/chemistryApi";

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
  genreData: GenreData[];
}

export default function MatchingResult() {
  const navigate = useNavigate();
  const location = useLocation();

  const stateResult = (location.state as any)?.result;
  const stateInputs = (location.state as any)?.inputs; // { user, info }

  const [me, setMe] = useState<UserProfile | null>(null);
  const [partner, setPartner] = useState<UserProfile | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [togetherLiked, setTogetherLiked] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<{
    distance: number;
    comment: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const didFetch = useRef(false);

  // 0~10 → 0~100
  const convertGenre = (userGenre: Record<string, number> = {}): GenreData[] =>
    Object.entries(userGenre).map(([genre, score]) => ({
      genre,
      score: Math.round((score ?? 0) * 10),
    }));

  const toUserProfile = (
    user: any,
    personalityComment?: string
  ): UserProfile => ({
    nickname: user?.nickname ?? "",
    email: user?.email ?? "",
    profileImage: user?.profileUrl ?? "/default.png",
    hashtags: user?.hashtags ?? [],
    personalityComment: personalityComment ?? "",
    genreData: convertGenre(user?.userGenre),
  });

  const fillFromPayload = (payload: any) => {
    if (!payload) return false;
    try {
      setMe(toUserProfile(payload.me, payload.metrics?.comment));
      setPartner(toUserProfile(payload.partner));
      setRecommendations(payload.recommendations ?? []);
      setTogetherLiked(payload.togetherLiked ?? []);
      setMetrics(payload.metrics ?? null);
      return true;
    } catch (e) {
      // console.error("응답 파싱 실패:", e);
      return false;
    }
  };

  const fillFromResultEnvelope = (resultEnvelope: any) => {
    const ok = resultEnvelope?.success === true;
    const data = resultEnvelope?.data;
    if (!ok || !data) return false;
    return fillFromPayload(data);
  };

  useEffect(() => {
    (async () => {
      if (stateResult) {
        const used = fillFromResultEnvelope(stateResult);
        setIsLoading(false);
        if (used) return;
      }

      const savedRaw = sessionStorage.getItem("chemistry:last");
      if (savedRaw) {
        try {
          const saved = JSON.parse(savedRaw);
          if (Date.now() - saved.ts < 10 * 60_000) {
            const ok = fillFromResultEnvelope(saved.result);
            setIsLoading(false);
            if (ok) return;
          }
        } catch {}
      }

      if (!didFetch.current) {
        didFetch.current = true;
        try {
          const fallbackUser =
            stateInputs?.user ??
            JSON.parse(sessionStorage.getItem("chemistry:last") || "{}")?.inputs
              ?.user ??
            "";
          const fallbackInfo =
            stateInputs?.info ??
            JSON.parse(sessionStorage.getItem("chemistry:last") || "{}")?.inputs
              ?.info ??
            "";

          if (!fallbackUser) {
            navigate("/matching");
            return;
          }

          const { data } = await postChemistry(fallbackUser, fallbackInfo);
          const ok = fillFromResultEnvelope(data);

          sessionStorage.setItem(
            "chemistry:last",
            JSON.stringify({
              inputs: { user: fallbackUser, info: fallbackInfo },
              result: data,
              ts: Date.now(),
            })
          );

          setIsLoading(false);
          if (ok) return;
        } catch (err) {
          // console.error("fetchData 오류(최종):", err);
          setIsLoading(false);
        }
      }
    })();
  }, [stateResult, stateInputs, navigate]);

  useEffect(() => {
    window.history.replaceState(null, "", "/matching/result");
  }, []);

  if (isLoading || !me || !partner) {
    return <div className="text-center py-20">로딩 중...</div>;
  }

  // ✅ Best/Worst 각각 1개만 + 모두 0이면 '-'
  // 두 사람(me + partner) 합산 점수로 선택
  const pickBestWorstCombined = (
    meData: GenreData[] = [],
    partnerData: GenreData[] = []
  ) => {
    // 장르 목록: me → partner 순서로 유니온(순서 안정성)
    const order = Array.from(
      new Set([
        ...meData.map((g) => g.genre),
        ...partnerData.map((g) => g.genre),
      ])
    );

    if (order.length === 0) return { best: ["-"], worst: ["-"] };

    const meMap = new Map(meData.map((d) => [d.genre, d.score ?? 0]));
    const ptMap = new Map(partnerData.map((d) => [d.genre, d.score ?? 0]));

    // 합산 점수
    const sums = order.map((g) => (meMap.get(g) ?? 0) + (ptMap.get(g) ?? 0));

    // 모두 0이면 '-'
    if (sums.every((s) => s === 0)) return { best: ["-"], worst: ["-"] };

    const max = Math.max(...sums);
    const min = Math.min(...sums);

    // 동점 있어도 첫 번째 항목 1개만 선택
    const best = [order[sums.indexOf(max)]];
    const worst = [order[sums.indexOf(min)]];

    return { best, worst };
  };

  const { best: bestGenres, worst: worstGenres } = pickBestWorstCombined(
    me.genreData,
    partner.genreData
  );

  // ===== 레이더 차트 Helper들 =====
  // 장르 순서(두 유저의 합집합)
  const GENRES = Array.from(
    new Set<string>([
      ...me.genreData.map((g) => g.genre),
      ...partner.genreData.map((g) => g.genre),
    ])
  );
  const SIZE = 200;
  const CENTER = SIZE / 2;
  const RADIUS = 80;

  const pointAt = (angleRad: number, value01: number) => {
    const r = RADIUS * value01;
    const x = CENTER + r * Math.cos(angleRad);
    const y = CENTER + r * Math.sin(angleRad);
    return `${x},${y}`;
  };

  // ✅ 실제 path 계산
  const createSpiderChartPath = (data: GenreData[]) => {
    const n = GENRES.length || 1;
    const map = new Map(data.map((d) => [d.genre, d.score])); // 0~100
    const pts = GENRES.map((g, i) => {
      const score01 = (map.get(g) ?? 0) / 100;
      const angle = ((Math.PI * 2) / n) * i - Math.PI / 2; // 위쪽 시작
      return pointAt(angle, score01);
    });
    return `M${pts.join(" L ")} Z`;
  };

  // ✅ 그리드
  const createGridLines = (): ReactElement[] => {
    const n = GENRES.length || 1;
    const rings = [0.25, 0.5, 0.75, 1];
    const lines: ReactElement[] = [];

    rings.forEach((r, idx) => {
      const pts = Array.from({ length: n }, (_, i) => {
        const angle = ((Math.PI * 2) / n) * i - Math.PI / 2;
        return pointAt(angle, r);
      });
      lines.push(
        <path
          key={`ring-${idx}`}
          d={`M${pts.join(" L ")} Z`}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      );
    });

    // 축선
    Array.from({ length: n }).forEach((_, i) => {
      const angle = ((Math.PI * 2) / n) * i - Math.PI / 2;
      const [x, y] = pointAt(angle, 1).split(",").map(Number);
      lines.push(
        <line
          key={`axis-${i}`}
          x1={CENTER}
          y1={CENTER}
          x2={x}
          y2={y}
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      );
    });

    return lines;
  };

  // ✅ 라벨
  const getGenreLabels = (): ReactElement[] => {
    const n = GENRES.length || 1;
    return GENRES.map((g, i) => {
      const angle = ((Math.PI * 2) / n) * i - Math.PI / 2;
      const x = CENTER + (RADIUS + 12) * Math.cos(angle);
      const y = CENTER + (RADIUS + 12) * Math.sin(angle);
      return (
        <text
          key={g}
          x={x}
          y={y}
          fontSize="10"
          textAnchor="middle"
          dominantBaseline="central"
        >
          {g}
        </text>
      );
    });
  };

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  // 거리(m): 0~1 → 0~100m
  const distanceM = Math.round((metrics?.distance ?? 0) * 100);

  return (
    <div className="w-full min-h-screen bg-white pt-16">
      <PageHeader title="영화 궁합 결과" />
      <div className="w-full px-4 py-6 flex-1">
        <MatchingResultContainer
          user2={partner.nickname}
          userGenreData={me.genreData}
          friendGenreData={partner.genreData}
          bestGenres={bestGenres}
          worstGenres={worstGenres}
          createSpiderChartPath={(gd) => createSpiderChartPath(gd)}
          createGridLines={() => createGridLines()}
          getGenreLabels={() => getGenreLabels()}
          info={metrics?.comment ?? ""}
          currentUserEmail="me@example.com"
          currentUserProfile={me}
          friendProfile={partner}
          distanceM={distanceM}
        />

        <div className="w-full mt-8 mb-8">
          <Button
            onClick={() => alert("궁합 결과 저장하기 기능 구현 예정!")}
            text="궁합 결과 저장하기"
            variant="primary"
          />
        </div>

        {/* 추천 영화 */}
        <div className="mb-8">
          {/*<h2 className="text-xl font-bold text-gray-900 mb-6">*/}
          {/*  함께 볼 추천 영화*/}
          {/*</h2>*/}

          <RowMovieSection
            title="추천 영화"
            movies={recommendations.map((m) => ({
              id: String(m.movieId),
              title: m.title,
              posterUrl: m.posterPath,
            }))}
            onMovieClick={handleMovieClick}
          />

          {togetherLiked.length > 0 && (
            <div>
              <RowMovieSection
                title="둘 다 재밌게 본 영화"
                movies={togetherLiked.map((m) => ({
                  id: String(m.movieId),
                  title: m.title,
                  posterUrl: m.posterPath,
                }))}
                onMovieClick={handleMovieClick}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
