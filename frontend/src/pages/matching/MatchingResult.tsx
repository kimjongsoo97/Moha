import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import RowMovieSection from "../../components/section/RowMovieSection";
import MatchingResultContainer from "../../components/container/MatchingResultContainer";
import PageHeader from "../../components/layout/PageHeader";
import Button from "../../components/common/Button";
import { postChemistry } from "@/apis/chemistryApi";

interface GenreData {
  genre: string;
  score: number;
}

// ✅ 컨테이너가 기대하는 UserProfile과 동일하게 맞춤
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

  // state로 전달된 결과/입력 (입력 페이지에서 set해줌)
  const stateResult = (location.state as any)?.result;
  const stateInputs = (location.state as any)?.inputs; // { user, info }

  const [me, setMe] = useState<UserProfile | null>(null);
  const [partner, setPartner] = useState<UserProfile | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [togetherLiked, setTogetherLiked] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<{ distance: number; comment: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // React 18 개발모드 이펙트 2회 방지
  const didFetch = useRef(false);

  // 0~10 점수를 0~100으로 스케일 변환
  const convertGenre = (userGenre: Record<string, number>): GenreData[] =>
    Object.entries(userGenre ?? {}).map(([genre, score]) => ({
      genre,
      score: Math.round((score ?? 0) * 10),
    }));

  // ✅ 응답 payload → 컨테이너 UserProfile로 변환하는 어댑터
  const toUserProfile = (user: any, personalityComment?: string): UserProfile => ({
    nickname: user?.nickname ?? "",
    email: user?.email ?? "", // 응답에 없으면 기본값
    profileImage: user?.profileUrl ?? "/default.png", // profileUrl → profileImage
    hashtags: user?.hashtags ?? [], // 응답에 없으면 기본값
    personalityComment: personalityComment ?? "", // metrics.comment 등으로 대체
    genreData: convertGenre(user?.userGenre ?? {}),
  });

  // payload를 상태에 채우기
  const fillFromPayload = (payload: any) => {
    if (!payload) return false;
    try {
      const meProfile = toUserProfile(payload.me, payload.metrics?.comment);
      const partnerProfile = toUserProfile(payload.partner);

      setMe(meProfile);
      setPartner(partnerProfile);

      setRecommendations(payload.recommendations ?? []);
      setTogetherLiked(payload.togetherLiked ?? []);
      setMetrics(payload.metrics ?? null);
      return true;
    } catch (e) {
      console.error("응답 파싱 실패:", e);
      return false;
    }
  };

  // resultEnvelope: { success, data }
  const fillFromResultEnvelope = (resultEnvelope: any) => {
    const ok = resultEnvelope?.success === true;
    const data = resultEnvelope?.data;
    if (!ok || !data) return false;
    return fillFromPayload(data);
  };

  useEffect(() => {
    (async () => {
      // 1) state.result가 있으면 그대로 사용(재호출 X)
      if (stateResult) {
        const used = fillFromResultEnvelope(stateResult);
        setIsLoading(false);
        if (used) return;
      }

      // 2) 세션 캐시 복구(10분 TTL)
      const savedRaw = sessionStorage.getItem("chemistry:last");
      if (savedRaw) {
        try {
          const saved = JSON.parse(savedRaw);
          if (Date.now() - saved.ts < 10 * 60_000) {
            const ok = fillFromResultEnvelope(saved.result);
            setIsLoading(false);
            if (ok) return;
          }
        } catch {
          // ignore
        }
      }

      // 3) 최후 수단: 캐시/state가 없으면 단 1회 POST
      if (!didFetch.current) {
        didFetch.current = true;
        try {
          const fallbackUser =
            stateInputs?.user ??
            JSON.parse(sessionStorage.getItem("chemistry:last") || "{}")?.inputs?.user ??
            "";
          const fallbackInfo =
            stateInputs?.info ??
            JSON.parse(sessionStorage.getItem("chemistry:last") || "{}")?.inputs?.info ??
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
          console.error("fetchData 오류(최종):", err);
          setIsLoading(false);
        }
      }
    })();
  }, [stateResult, stateInputs, navigate]);

  // (선택) 과거 쿼리 흔적 제거
  useEffect(() => {
    window.history.replaceState(null, "", "/matching/result");
  }, []);

  if (isLoading || !me || !partner) {
    return <div className="text-center py-20">로딩 중...</div>;
  }

  const bestGenres = me.genreData.filter((g) => g.score >= 80).map((g) => g.genre);
  const worstGenres = me.genreData.filter((g) => g.score <= 50).map((g) => g.genre);

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <PageHeader title="영화 궁합 결과" />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <MatchingResultContainer
          user2={partner.nickname}
          userGenreData={me.genreData}
          friendGenreData={partner.genreData}
          bestGenres={bestGenres}
          worstGenres={worstGenres}
          // onShareCompatibility={() => alert("궁합 결과를 공유했습니다!")}
          createSpiderChartPath={() => ""} // TODO
          createGridLines={() => []}
          getGenreLabels={() => []}
          info={stateInputs?.info || metrics?.comment || ""}
          currentUserEmail="me@example.com"
          currentUserProfile={me}      // ✅ 타입 일치
          friendProfile={partner}      // ✅ 타입 일치
        />

        <div className="mt-8 mb-8 max-w-md mx-auto">
          <Button
            onClick={() => alert("궁합 결과 저장하기 기능 구현 예정!")}
            text="궁합 결과 저장하기"
            variant="primary"
          />
        </div>

        {/* 추천 영화 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">함께 볼 추천 영화</h2>

          <RowMovieSection
            title="추천 영화"
            movies={recommendations.map((m) => ({
              id: String(m.movieId),
              title: m.title,
              posterUrl: m.posterPath,
            }))}
            onMovieClick={handleMovieClick}
          />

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
      </div>
    </div>
  );
}
