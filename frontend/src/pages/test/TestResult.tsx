import Button from "../../components/common/Button";

// src/pages/test/TestResult.tsx
import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import RowMovieSection from "../../components/section/RowMovieSection";
import MyPreferenceResult from "../../components/container/MyPreferenceResult";
import PreferenceChemySection from "../../components/section/PreferenceChemySection";
import ResultButtonSection from "../../components/section/ResultButtonSection";
import TestShareModal from "../../components/modal/TestShareModal";
import { MOVIE_PERSONALITY_TYPES } from "../../constants/MoviePersonalityData";
import type { MoviePersonalityType } from "../../types/movie/MoviePersonalityType";

import { type OnboardingStatus, postOnboardingResult, putOnboardingResult } from "@/apis/testApi";

export default function PreferenceTestResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);

  // 전달받은 값
  const answers = (location.state?.answers as string[]) || [];
  const status = (location.state?.status as OnboardingStatus) || undefined;

  // 결과 계산
  const result: MoviePersonalityType = useMemo(() => {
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

    answers.forEach((answer, index) => {
      const isA = answer === "A";
      switch (index) {
        case 0:
          isA ? (scores.artist += 2) : (scores.blockbuster += 2);
          break;
        case 1:
          isA ? (scores.romantic += 2) : (scores.action += 2);
          break;
        case 2:
          isA ? (scores.artist += 2) : (scores.detective += 2);
          break;
        case 3:
          isA ? (scores.romantic += 2) : (scores.fantasy += 2);
          break;
        case 4:
          isA ? (scores.detective += 2) : (scores.twist += 2);
          break;
        case 5:
          isA ? (scores.romantic += 2) : (scores.action += 2);
          break;
        case 6:
          isA ? (scores.artist += 2) : (scores.comedy += 2);
          break;
        case 7:
          isA ? (scores.twist += 2) : (scores.comedy += 2);
          break;
        case 8:
          isA ? (scores.detective += 2) : (scores.comedy += 2);
          break;
        case 9:
          isA ? (scores.artist += 2) : (scores.comedy += 2);
          break;
        case 10:
          isA ? (scores.fantasy += 2) : (scores.blockbuster += 2);
          break;
        case 11:
          isA ? (scores.detective += 2) : (scores.blockbuster += 2);
          break;
        default:
          break;
      }
    });

    const maxScore = Math.max(...Object.values(scores));
    const resultTypeKey = Object.keys(scores).find((k) => scores[k as keyof typeof scores] === maxScore) as keyof typeof scores;

    return MOVIE_PERSONALITY_TYPES.find((t) => t.id === resultTypeKey) || MOVIE_PERSONALITY_TYPES[0];
  }, [answers]);

  const recommendedMovies = result.recommendedMovies.map((movie) => ({
    ...movie,
    id: String(movie.id || movie.movieId || ""),
  }));

  const defaultOneLiner = useMemo(() => {
    return result?.name ? `${result.name} 타입이에요.` : "나만의 영화 취향을 찾았어요.";
  }, [result]);

  const defaultHashtags: string[] = useMemo(() => {
    const fallback = ["액션", "스릴러", "로맨스"];
    // @ts-ignore
    const tags = (result?.tags || result?.keywords) as string[] | undefined;
    return tags && tags.length ? tags.slice(0, 5) : fallback;
  }, [result]);

  if (!answers.length) {
    navigate("/preference/preview");
    return null;
  }

  // ✅ "더 자세한 추천 받기" 로직: 로그인 상태면 /recommend로 이동
  const handleGoToRecommend = () => {
    if (!status) {
      alert("잘못된 접근입니다.");
      navigate("/login");
      return;
    }
    if (status === "GUEST") {
      alert("로그인이 필요합니다.");
      navigate("/login");
      return;
    }
    // 로그인한 경우 → 추천 페이지로 이동
    navigate("/recommend");
  };

  // "취향 저장하기" 로직
  const handleSaveResult = async () => {
    if (!status) {
      alert("잘못된 접근입니다.");
      navigate("/login");
      return;
    }
    if (status === "GUEST") {
      alert("로그인이 필요합니다.");
      navigate("/login");
      return;
    }
    if (status !== "CREATE" && status !== "UPDATE") {
      alert("잘못된 접근입니다.");
      return;
    }

    const payload = {
      type: (result as any)?.code || (result?.id?.toUpperCase?.() ?? "A1"),
      profileUrl: result.imagePath || "/assets/profile-default.png",
      hashtag: defaultHashtags,
      oneLiner: defaultOneLiner,
    };

    try {
      if (status === "CREATE") {
        await postOnboardingResult(payload);
        alert("온보딩 결과 저장 완료");
      } else if (status === "UPDATE") {
        await putOnboardingResult(payload);
        alert("프로필 저장을 완료했습니다");
      }
      navigate("/");
    } catch (err: any) {
      const statusCode = err?.response?.status;
      const msg = err?.response?.data?.message;

      if (statusCode === 409) {
        alert("온보딩 결과가 이미 존재합니다.");
        return;
      }
      if (statusCode === 404) {
        alert("사용자를 찾을 수 없습니다.");
        return;
      }
      alert(msg || '저장 중 오류가 발생했습니다.');
      // console.error(err);
    }
  };

  const handleShareResult = () => setShowModal(true);
  const handleRetakeTest = () => navigate("/test/preview");
  const handleMovieClick = (movieId: string) => navigate(`/movie/${movieId}`);

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="w-full mx-auto px-4 py-6">
        <MyPreferenceResult result={result} />

        <RowMovieSection
          title="나에게 맞는 추천 영화"
          movies={recommendedMovies}
          onMovieClick={handleMovieClick}
          titleClassName="w-fit mx-auto mb-8 text-lg font-semibold text-gray-800 bg-[linear-gradient(to_top,theme(colors.question)_50%,transparent_50%)]"
          hideRank={true}
        />

        <PreferenceChemySection result={result} />

        <ResultButtonSection
          onDetailedRecommendation={handleGoToRecommend}
          onShareResult={handleShareResult}
          onRetakeTest={handleRetakeTest}
          onSaveResult={handleSaveResult}
          showSaveButton={status !== "GUEST"}
        />
      </div>

      <TestShareModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
