// import Button from "../../components/common/Button";

// src/pages/test/TestResult.tsx
import { useState, useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import RowMovieSection from "../../components/section/RowMovieSection";
import MyPreferenceResult from "../../components/container/MyPreferenceResult";
import PreferenceChemySection from "../../components/section/PreferenceChemySection";
import ResultButtonSection from "../../components/section/ResultButtonSection";
import { MOVIE_PERSONALITY_TYPES } from "../../constants/MoviePersonalityData";
import { PERSONALITY_FEATURES } from "../../constants/Myfeature";
import type { MoviePersonalityType } from "../../types/movie/MoviePersonalityType";

import { type OnboardingStatus, postOnboardingResult, putOnboardingResult } from "@/apis/testApi";
import { toPng } from "html-to-image"; // 패키지 설치 후 주석 해제
import { useConfirm } from "../../components/common/ConfirmContext";

export default function PreferenceTestResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { alert, toast } = useConfirm();
  const [isCapturing, setIsCapturing] = useState(false);
  // const resultPageRef = useRef<HTMLDivElement>(null);
  const captureAreaRef = useRef<HTMLDivElement>(null);

  // 전달받은 값
  const answers = (location.state?.answers as string[]) || [];
  const status = (location.state?.status as OnboardingStatus) || undefined;

  // 결과 계산
  // const result: MoviePersonalityType = useMemo(() => {
  //   const scores = {
  //     detective: 0,
  //     artist: 0,
  //     blockbuster: 0,
  //     twist: 0,
  //     romantic: 0,
  //     action: 0,
  //     fantasy: 0,
  //     comedy: 0,
  //   };

  //   answers.forEach((answer, index) => {
  //     const isA = answer === "A";
  //     switch (index) {
  //       case 0:
  //         isA ? (scores.artist += 2) : (scores.blockbuster += 2);
  //         break;
  //       case 1:
  //         isA ? (scores.romantic += 2) : (scores.action += 2);
  //         break;
  //       case 2:
  //         isA ? (scores.artist += 2) : (scores.detective += 2);
  //         break;
  //       case 3:
  //         isA ? (scores.romantic += 2) : (scores.fantasy += 2);
  //         break;
  //       case 4:
  //         isA ? (scores.detective += 2) : (scores.twist += 2);
  //         break;
  //       case 5:
  //         isA ? (scores.romantic += 2) : (scores.action += 2);
  //         break;
  //       case 6:
  //         isA ? (scores.artist += 2) : (scores.comedy += 2);
  //         break;
  //       case 7:
  //         isA ? (scores.twist += 2) : (scores.comedy += 2);
  //         break;
  //       case 8:
  //         isA ? (scores.detective += 2) : (scores.comedy += 2);
  //         break;
  //       case 9:
  //         isA ? (scores.artist += 2) : (scores.comedy += 2);
  //         break;
  //       case 10:
  //         isA ? (scores.fantasy += 2) : (scores.blockbuster += 2);
  //         break;
  //       case 11:
  //         isA ? (scores.detective += 2) : (scores.blockbuster += 2);
  //         break;
  //       default:
  //         break;
  //     }
  //   });

  //   const maxScore = Math.max(...Object.values(scores));
  //   const resultTypeKey = Object.keys(scores).find((k) => scores[k as keyof typeof scores] === maxScore) as keyof typeof scores;

  //   return MOVIE_PERSONALITY_TYPES.find((t) => t.id === resultTypeKey) || MOVIE_PERSONALITY_TYPES[0];
  // }, [answers]);

  const result: MoviePersonalityType = useMemo(() => {
    const SCORE_MAP: Record<number, { A: keyof typeof scores; B: keyof typeof scores }> = {
      1: { A: "artist", B: "blockbuster" },
      2: { A: "romantic", B: "action" },
      3: { A: "artist", B: "detective" },
      4: { A: "romantic", B: "fantasy" },
      5: { A: "detective", B: "twist" },
      6: { A: "romantic", B: "action" },
      7: { A: "artist", B: "action" },
      8: { A: "twist", B: "comedy" },
      9: { A: "twist", B: "comedy" },
      10: { A: "artist", B: "blockbuster" },
      11: { A: "fantasy", B: "blockbuster" },
      12: { A: "detective", B: "blockbuster" },
    };

    // 초기 점수/카운터
    const scores = {
      detective: 0,
      artist: 0,
      blockbuster: 0,
      twist: 0,
      romantic: 0,
      action: 0,
      fantasy: 0,
      comedy: 0,
    };
    const hitCounts = { ...scores }; // 해당 타입이 득점한 문항 수

    // 득점 집계
    answers.forEach((ans, idx) => {
      const q = idx + 1;
      const m = SCORE_MAP[q];
      if (!m) return;
      const key = (ans === "A" ? m.A : m.B) as keyof typeof scores;
      scores[key] += 2;
      hitCounts[key] += 1;
    });

    // 타입별 최대 가능 점수(= 연결 문항수 × 2) 산출
    const maxPossible: Record<keyof typeof scores, number> = {
      detective: 0,
      artist: 0,
      blockbuster: 0,
      twist: 0,
      romantic: 0,
      action: 0,
      fantasy: 0,
      comedy: 0,
    };
    Object.values(SCORE_MAP).forEach(({ A, B }) => {
      maxPossible[A] += 2;
      maxPossible[B] += 2;
    });

    // 정규화 점수
    const normalized: Record<keyof typeof scores, number> = Object.fromEntries(
      Object.entries(scores).map(([k, v]) => {
        const mp = Math.max(1, maxPossible[k as keyof typeof scores]); // 0분모 방지
        return [k, v / mp];
      })
    ) as any;

    // 타이브레이커:
    //   1) 정규화 점수 높은 순
    //   2) 해당 타입 득점 문항 수(hitCounts) 많은 순
    //   3) 희소타입 우선 순서(rarityOrder)
    //   4) 마지막엔 해시 기반 안정 무작위로 키순 bias 제거
    const rarityOrder: (keyof typeof scores)[] = ["twist", "action", "fantasy", "blockbuster", "romantic", "artist", "detective", "comedy"];
    const hash = (s: string) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
      return h >>> 0;
    };
    const answerKey = answers.join("");

    const resultTypeKey = (Object.keys(scores) as (keyof typeof scores)[]).sort((a, b) => {
      const d1 = normalized[b] - normalized[a];
      if (d1 !== 0) return d1 > 0 ? 1 : -1;

      const d2 = hitCounts[b] - hitCounts[a];
      if (d2 !== 0) return d2;

      const r1 = rarityOrder.indexOf(a);
      const r2 = rarityOrder.indexOf(b);
      if (r1 !== r2) return r1 - r2;

      const ha = hash(answerKey + a) % 1000;
      const hb = hash(answerKey + b) % 1000;
      return hb - ha;
    })[0];

    return MOVIE_PERSONALITY_TYPES.find((t) => t.id === resultTypeKey) || MOVIE_PERSONALITY_TYPES[0];
  }, [answers]);

  const recommendedMovies = result.recommendedMovies.map((movie) => ({
    ...movie,
    id: String(movie.id || movie.movieId || ""),
    movieId: String(movie.movieId || movie.id || ""),
  }));

  const defaultOneLiner = useMemo(() => {
    return result?.name ? `${result.name} 타입이에요.` : "나만의 영화 취향을 찾았어요.";
  }, [result]);

  const defaultHashtags: string[] = useMemo(() => {
    // 해당 성격 유형의 특징을 해시태그로 사용
    const personalityFeatures = PERSONALITY_FEATURES[result.id as keyof typeof PERSONALITY_FEATURES];
    return personalityFeatures || ["액션", "스릴러", "로맨스"]; // fallback
  }, [result]);

  if (!answers.length) {
    navigate("/preference/preview");
    return null;
  }

  // ✅ "더 자세한 추천 받기" 로직: 로그인 상태면 /recommend로 이동
  const handleGoToRecommend = async () => {
    if (!status) {
      await alert("잘못된 접근입니다.");
      navigate("/login");
      return;
    }
    if (status === "GUEST") {
      await alert("로그인이 필요합니다.");
      navigate("/login");
      return;
    }
    // 로그인한 경우 → 추천 페이지로 이동
    navigate("/recommend");
  };

  // "취향 저장하기" 로직
  const handleSaveResult = async () => {
    if (!status) {
      await alert("잘못된 접근입니다.");
      navigate("/login");
      return;
    }
    if (status === "GUEST") {
      await alert("로그인이 필요합니다.");
      navigate("/login");
      return;
    }
    if (status !== "CREATE" && status !== "UPDATE") {
      await alert("잘못된 접근입니다.");
      return;
    }

    const payload = {
      type: (result as any)?.code || (result?.id?.toUpperCase?.() ?? "A1"),
      profileUrl: result.imagePath || "/assets/profile-default.png",
      hashtag: defaultHashtags,
      oneLiner: defaultOneLiner,
      ...(status === "CREATE" && result.userGenre && { userGenre: result.userGenre }),
    };

    // 디버깅용 로그
    console.log("Sending payload:", payload);

    try {
      if (status === "CREATE") {
        await postOnboardingResult(payload);
        toast(undefined, "취향 테스트 결과 저장 완료", 2500);
        // await alert("온보딩 결과 저장 완료");
      } else if (status === "UPDATE") {
        await putOnboardingResult(payload);
        // await alert("프로필 저장을 완료했습니다");
        toast(undefined, "프로필 저장을 완료했습니다", 2500);
      }
      // navigate("/");
    } catch (err: any) {
      const statusCode = err?.response?.status;
      const msg = err?.response?.data?.message;

      if (statusCode === 409) {
        await alert("온보딩 결과가 이미 존재합니다.");
        return;
      }
      if (statusCode === 404) {
        await alert("사용자를 찾을 수 없습니다.");
        return;
      }
      await alert(msg || "저장 중 오류가 발생했습니다.");
      // console.error(err);
    }
  };

  // 결과 페이지를 이미지로 캡처하고 공유하는 함수
  const handleShareResult = async () => {
    // console.log('handleShareResult 함수 호출됨');
    // console.log('captureAreaRef.current:', captureAreaRef.current);

    if (!captureAreaRef.current) {
      await alert("캡처할 영역을 찾을 수 없습니다.");
      return;
    }

    // 로딩 시작
    setIsCapturing(true);

    try {
      // console.log('이미지 캡처 시작...');

      // 약간의 지연 후 캡처 (DOM 준비 시간)
      await new Promise((resolve) => setTimeout(resolve, 100));

      // 지정된 영역만 이미지로 캡처 (CORS 에러 방지 옵션 적용)
      const dataUrl = await toPng(captureAreaRef.current, {
        quality: 0.8, // 품질을 약간 낮춰서 속도 향상
        backgroundColor: "#ffffff",
        pixelRatio: 1,
        cacheBust: false, // 캐시 사용으로 속도 향상
        skipFonts: true, // 외부 폰트 스킵으로 CORS 에러 방지
        includeQueryParams: false, // 쿼리 파라미터 제외
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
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
              // console.warn('외부 이미지 제외:', img.src);
              return false;
            }
          }

          return true;
        },
      });

      // 이미지를 다운로드
      // console.log('이미지 캡처 완료, 다운로드 시작...');
      const timestamp = Date.now();
      const randomNum = Math.floor(Math.random() * 10000);
      const filename = `mohacinema_${timestamp}_${randomNum}.png`;

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();
      // console.log('이미지 다운로드 완료:', filename);

      // 성공 알림
      // await alert('이미지가 성공적으로 저장되었습니다!');
      toast(undefined, "이미지가 저장되었습니다!", 2500);
    } catch (error) {
      // console.error('이미지 캡처 중 오류가 발생했습니다:', error);

      // 폴백: Web Share API 시도
      try {
        if (navigator.share) {
          await navigator.share({
            title: "영화 취향 검사 결과",
            text: `나는 ${result.name} 타입이에요! 모하에서 영화 취향 검사를 해보세요.`,
            url: window.location.href,
          });
        } else {
          // Web Share API를 지원하지 않는 경우 URL 복사
          await navigator.clipboard.writeText(window.location.href);
          // alert('이미지 저장에 실패했지만, 결과 페이지 링크가 클립보드에 복사되었습니다!');
        }
      } catch (fallbackError) {
        // console.error('폴백 공유도 실패:', fallbackError);
        // 마지막 폴백: 에러 알림
        await alert("공유 기능에 문제가 발생했습니다.");
      }
    } finally {
      // 로딩 상태 해제
      setIsCapturing(false);
    }
  };

  const handleRetakeTest = () => navigate("/test/preview");
  const handleMovieClick = (movieId: string) => navigate(`/movie/${movieId}`);

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="w-full mx-auto px-4 py-6">
        {/* 이미지 캡처 대상 영역 */}
        <div ref={captureAreaRef}>
          <MyPreferenceResult result={result} />
          <PreferenceChemySection result={result} />
        </div>

        <RowMovieSection
          title="나에게 맞는 추천 영화"
          movies={recommendedMovies}
          onMovieClick={handleMovieClick}
          titleClassName="w-fit mx-auto mb-8 text-lg font-semibold text-gray-800 bg-[linear-gradient(to_top,theme(colors.question)_50%,transparent_50%)]"
          hideRank={true}
        />

        <ResultButtonSection
          onDetailedRecommendation={handleGoToRecommend}
          onShareResult={handleShareResult}
          onRetakeTest={handleRetakeTest}
          onSaveResult={handleSaveResult}
          showSaveButton={status !== "GUEST"}
          isCapturing={isCapturing}
        />
      </div>
    </div>
  );
}
