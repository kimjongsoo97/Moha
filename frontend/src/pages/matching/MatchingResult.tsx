import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef, useState, type ReactElement } from "react";
import RowMovieSection from "../../components/section/RowMovieSection";
import MatchingResultContainer from "../../components/container/MatchingResultContainer";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import { postChemistry } from "@/apis/chemistryApi";
import { toPng } from "html-to-image";
import { useConfirm } from "../../components/common/ConfirmContext";

interface GenreData {
  genre: string;
  score: number;
}

interface UserProfile {
  nickname: string;
  email: string;
  profileImage: string;
  profileUrl: string;
  hashtags: string[];
  personalityComment: string;
  genreData: GenreData[];
}

export default function MatchingResult() {
  const navigate = useNavigate();
  const location = useLocation();
  const { alert, toast } = useConfirm();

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
  const [isCapturing, setIsCapturing] = useState(false);

  const didFetch = useRef(false);
  const matchingResultRef = useRef<HTMLDivElement>(null);

  // 0~10 → 0~100
  const convertGenre = (userGenre: Record<string, number> = {}): GenreData[] =>
    Object.entries(userGenre).map(([genre, score]) => ({
      genre,
      score: Math.round((score ?? 0) * 10),
    }));

  const defaultProfile = "/assets/common/profile-default.png";

  const toUserProfile = (user: any, personalityComment?: string): UserProfile => ({
    nickname: user?.nickname ?? "",
    email: user?.email ?? "",
    profileImage: user?.profileUrl ?? defaultProfile,
    profileUrl: user?.profileUrl ?? defaultProfile,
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
          const fallbackUser = stateInputs?.user ?? JSON.parse(sessionStorage.getItem("chemistry:last") || "{}")?.inputs?.user ?? "";
          const fallbackInfo = stateInputs?.info ?? JSON.parse(sessionStorage.getItem("chemistry:last") || "{}")?.inputs?.info ?? "";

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
  const pickBestWorstCombined = (meData: GenreData[] = [], partnerData: GenreData[] = []) => {
    // 장르 목록: me → partner 순서로 유니온(순서 안정성)
    const order = Array.from(new Set([...meData.map((g) => g.genre), ...partnerData.map((g) => g.genre)]));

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

  const { best: bestGenres, worst: worstGenres } = pickBestWorstCombined(me.genreData, partner.genreData);

  // ===== 레이더 차트 Helper들 =====
  const AXIS_ORDER = ["로맨스", "판타지/SF", "드라마", "코미디/가족", "다큐멘터리", "스릴러", "액션/모험"] as const;

  const normalize = (s: string) => s.replace(/\s+/g, "").replace(/\/|&/g, "/").toLowerCase();

  const SIZE = 200;
  const CENTER = SIZE / 2;
  const RADIUS = 80;
  const LABEL_R = RADIUS + 12;

  const angleForIndex = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / AXIS_ORDER.length;

  const pointAt = (angleRad: number, value01: number) => {
    const r = RADIUS * value01;
    const x = CENTER + r * Math.cos(angleRad);
    const y = CENTER + r * Math.sin(angleRad);
    return `${x},${y}`;
  };

  // Path 생성: 항상 AXIS_ORDER 순서로
  const createSpiderChartPath = (data: GenreData[]) => {
    const map = new Map(data.map((d) => [normalize(d.genre), Math.max(0, Math.min(100, d.score))]));
    const pts = AXIS_ORDER.map((name, i) => {
      const score = map.get(normalize(name)) ?? 0;
      const angle = angleForIndex(i);
      return pointAt(angle, score / 100);
    });
    return `M${pts.join(" L ")} Z`;
  };

  // 그리드도 고정 축 기준
  const createGridLines = (): ReactElement[] => {
    const n = AXIS_ORDER.length;
    const rings = [0.25, 0.5, 0.75, 1];
    const lines: ReactElement[] = [];

    rings.forEach((r, idx) => {
      const pts = Array.from({ length: n }, (_, i) => {
        const angle = angleForIndex(i);
        return pointAt(angle, r);
      });
      lines.push(<path key={`ring-${idx}`} d={`M${pts.join(" L ")} Z`} fill="none" stroke="#e5e7eb" strokeWidth="1" />);
    });

    // 축선
    Array.from({ length: n }).forEach((_, i) => {
      const angle = angleForIndex(i);
      const [x, y] = pointAt(angle, 1).split(",").map(Number);
      lines.push(<line key={`axis-${i}`} x1={CENTER} y1={CENTER} x2={x} y2={y} stroke="#e5e7eb" strokeWidth="1" />);
    });

    return lines;
  };

  // 라벨: x/y 미세 보정 맵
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

  const getGenreLabels = (): ReactElement[] =>
    AXIS_ORDER.map((name, i) => {
      const a = angleForIndex(i);
      const x0 = CENTER + LABEL_R * Math.cos(a);
      const y0 = CENTER + LABEL_R * Math.sin(a);
      const x = x0 + (LABEL_X_OFFSET[name] ?? 0);
      const y = y0 + (LABEL_Y_OFFSET[name] ?? 0);

      const ux = Math.cos(a),
        uy = Math.sin(a);
      const anchor: "start" | "middle" | "end" = ux > 0.4 ? "start" : ux < -0.4 ? "end" : "middle";
      const baseline = uy > 0.4 ? "hanging" : uy < -0.4 ? "ideographic" : "middle";

      return (
        <text key={name} x={x} y={y} fontSize="10" textAnchor={anchor} alignmentBaseline={baseline as any}>
          {name}
        </text>
      );
    });

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  // 궁합 결과 이미지 저장 함수
  const handleMatchingResultSave = async () => {
    if (!matchingResultRef.current) {
      await alert("캡처할 영역을 찾을 수 없습니다.");
      return;
    }

    // 로딩 시작
    setIsCapturing(true);

    try {
      // 약간의 지연 후 캡처 (DOM 준비 시간)
      await new Promise((resolve) => setTimeout(resolve, 100));

      // 지정된 영역만 이미지로 캡처 (CORS 에러 방지 옵션 적용)
      const dataUrl = await toPng(matchingResultRef.current, {
        quality: 0.8, // 품질을 약간 낮춰서 속도 향상
        backgroundColor: "#ffffff",
        pixelRatio: window.devicePixelRatio || 1, // 기기에 맞는 픽셀 비율 사용
        cacheBust: false, // 캐시 사용으로 속도 향상
        skipFonts: false, // 폰트 포함하여 더 정확한 렌더링
        includeQueryParams: false, // 쿼리 파라미터 제외
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
          // 반응형 차이를 최소화하기 위한 스타일 고정
          fontSize: "16px",
          lineHeight: "1.5",
        },
        filter: (node) => {
          // 문제가 될 수 있는 요소들 제외
          if (node.tagName === "STYLE") return false;
          if (node.tagName === "SCRIPT") return false;
          if (node.tagName === "LINK") return false; // 외부 CSS 링크 제외

          // 외부 이미지로 인한 CORS 에러 방지
          if (node.tagName === "IMG") {
            const img = node as HTMLImageElement;
            // 로컬 이미지가 아닌 경우 제외 (CORS 방지)
            if (img.src && !img.src.startsWith(window.location.origin) && !img.src.startsWith("data:")) {
              return false;
            }
          }

          return true;
        },
      });

      // 이미지를 다운로드
      const timestamp = Date.now();
      const randomNum = Math.floor(Math.random() * 10000);
      const filename = `moha_matching_result_${timestamp}_${randomNum}.png`;

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();

      // 성공 알림
      toast(undefined, "궁합 결과가 저장되었습니다!", 2500);
    } catch (error) {
      console.error("이미지 캡처 중 오류가 발생했습니다:", error);
      await alert("이미지 저장 중 문제가 발생했습니다.");
    } finally {
      // 로딩 상태 해제
      setIsCapturing(false);
    }
  };

  // 거리(m): 0~1 → 0~100m
  const distanceM = Math.round((metrics?.distance ?? 0) * 100);

  return (
    <div className="w-full min-h-screen bg-white pt-16">
      <PageHeader title="영화 궁합 결과" />
      <div className="w-full px-4 py-6 flex-1">
        <div ref={matchingResultRef}>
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
        </div>

        <div className="w-full mt-8 mb-8">
          {isCapturing ? (
            <div className="h-14 w-full text-lg py-3 px-8 rounded-lg font-bold transition-colors whitespace-nowrap bg-custom-red text-white opacity-80 cursor-not-allowed flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
              이미지 저장 중...
            </div>
          ) : (
            <Button onClick={handleMatchingResultSave} text="궁합 결과 저장하기" variant="primary" />
          )}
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
              movieId: m.movieId,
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
                  movieId: m.movieId,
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
