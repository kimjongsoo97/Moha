import { useState, useEffect, useRef } from "react";                // ✅ CHANGED: useRef 추가
import { useNavigate, useLocation } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import recommendResultMoha from "../../assets/추천결과모하2.png";
import RowMovieSection from "../../components/section/RowMovieSection";
import Button from "../../components/common/Button";
import { postComment } from "@/apis/recommandationApi";

export default function RecommendResult() {
  const navigate = useNavigate();
  const location = useLocation();

  // ❌ 기존: passedComment만 받아서 매번 post 호출
  // const passedComment = location.state?.comment || "";

  // ✅ CHANGED: state로 전달된 전체 payload(result, inputs)를 우선 사용
  const stateResult = (location.state as any)?.result;
  const stateInputs = (location.state as any)?.inputs;

  const [comment, setComment] = useState("");
  const [movies, setMovies] = useState<{ id: string; title: string; posterUrl: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ CHANGED: 개발모드 StrictMode에서 useEffect 2회 실행 가드
  const didFetch = useRef(false);

  const handleMovieClick = (movieId: string) => {
    navigate(`/movie/${movieId}`);
  };

  const goToSearch = () => {
    navigate("/search");
  };

  // ✅ CHANGED: 응답 파싱 헬퍼 (API 스키마에 맞게 매핑)
  const fillFromResult = (payload: any) => {
    const ok = payload?.success === true;
    const data = payload?.data;
    if (!ok || !data) return false;

    setComment(data.comment ?? "");
    setMovies(
      (data.content ?? []).map((m: any) => ({
        id: String(m.movieId),
        title: m.title,
        posterUrl: m.posterPath,
      }))
    );
    return true;
  };

  useEffect(() => {
    (async () => {
      // ✅ CHANGED [1]: location.state에 result가 있으면 그대로 사용 → 재호출 금지
      if (stateResult) {
        const used = fillFromResult(stateResult);
        setIsLoading(false);
        if (used) return; // 이미 채웠으면 끝
      }

      // ✅ CHANGED [2]: 세션 캐시 복구 (새로고침/F5 대응, TTL 10분)
      const savedRaw = sessionStorage.getItem("recommend:last");
      if (savedRaw) {
        try {
          const saved = JSON.parse(savedRaw);
          if (Date.now() - saved.ts < 10 * 60_000) {
            const ok = fillFromResult(saved.result);
            setIsLoading(false);
            if (ok) return; // 캐시로 복구 성공
          }
        } catch {
          // no-op
        }
      }

      // ✅ CHANGED [3]: 최후 수단으로만 POST 1회 (뒤로가기 진입 등에서 캐시 없을 때)
      if (!didFetch.current) {
        didFetch.current = true;
        try {
          // stateInputs 또는 세션캐시의 inputs에서 코멘트 복구, 없으면 빈 문자열
          const fallbackComment =
            stateInputs?.comment ??
            JSON.parse(sessionStorage.getItem("recommend:last") || "{}")?.inputs?.comment ??
            "";

          const { data } = await postComment(fallbackComment);
          fillFromResult(data);

          // 다음 뒤로가기/새로고침 대비 재저장
          sessionStorage.setItem(
            "recommend:last",
            JSON.stringify({
              inputs: { comment: fallbackComment },
              result: data,
              ts: Date.now(),
            })
          );
        } catch (err) {
          // console.error("❌ 추천 결과 불러오기 실패(최종):", err);
        } finally {
          setIsLoading(false);
        }
      }
    })();
  // ✅ CHANGED: 의존성에서 passedComment 제거, state 기반으로만 동작
  }, [stateResult, stateInputs]);

  // ✅ CHANGED: 혹시 쿼리스트링으로 들어온 흔적이 있으면 주소 정리 (선택)
  useEffect(() => {
    window.history.replaceState(null, "", "/recommend/result");
  }, []);

  // ✅ CHANGED: 기존에는 항상 POST가 먼저라서 로딩이 덜 의미 있었음 → 이제 캐시 우선 뒤 POST라 로딩 의미 명확
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-lg font-bold text-custom-black">결과 생성 중입니다...</p>
          <p className="text-sm text-gray-500 mt-2">잠시만 기다려주세요 😊</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white pt-16">
      <PageHeader title="영화 추천 결과" />
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 분석 결과 코멘트 */}
        <div className="text-center mb-8 border rounded-lg p-6">
          <p className="text-custom-black text-md font-bold mb-12">분석 결과</p>

          <img
            src={recommendResultMoha}
            alt="영화 추천 결과"
            className="w-full max-w-[400px] mx-auto h-full object-cover object-top block mx-auto rounded-lg"
          />
          <div className="bg-[#F5F5F5]  md:px-10 px-6 py-6 rounded-lg p-3">
            <p className="text-[#888888] text-sm leading-relaxed">{comment}</p>
          </div>
        </div>

        <div className="text-xl font-bold text-custom-black mb-4 px-2">
          추천 영화 리스트
        </div>

        <RowMovieSection
          title="추천 영화"
          titleClassName="inline-block bg-red-100 text-custom-red text-md px-3 py-1 mx-2 mb-3 rounded-lg"
          movies={movies}
          onMovieClick={handleMovieClick}
          hideRank={true}
        />

        <div className="mt-12 mb-8">
          <Button onClick={goToSearch} text="추천 정확도 높이기" variant="primary" />
        </div>
      </div>
    </div>
  );
}
