import { useState, useEffect } from "react";
import { postRatings } from "@/apis/ratingsApi";
import { useUserStore } from "@/stores/userStore";
import { useConfirm } from "../common/ConfirmContext";
import { useNavigate } from "react-router-dom";

type Action = "CREATED" | "UPDATED" | "DELETED";

interface StarRatingProps {
  initialRating?: number;
  movieId: number;
  readonly?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  showScore?: boolean;
  showComment?: boolean;

  /** 모드: 'controlled'면 부모가 API/상태 관리, 'self'면 컴포넌트가 직접 처리 */
  mode?: "controlled" | "self";

  /** controlled 모드: 사용자가 별점 클릭하면 호출됨 (값만 전달) */
  onChange?: (newRating: number) => void;

  /** 부모에 항상 통지하고 싶을 때 사용하는 콜백 (별칭) */
  onRatingChange?: (newRating: number) => void;

  /** self 모드: 서버 응답을 부모가 알아야 하면 (선택) */
  onAfterSubmit?: (payload: {
    action: Action;
    movieId: number;
    rating: number | null;
  }) => void;
}

export default function StarRating({
  initialRating = 0,
  movieId,
  readonly = false,
  size = "md",
  showScore = true,
  showComment = false,
  mode = "self",
  onChange,
  onRatingChange,
  onAfterSubmit,
}: StarRatingProps) {
  const { isLogin } = useUserStore();
  const [rating, setRating] = useState(initialRating);
  const { alert } = useConfirm();
  const { toast } = useConfirm();

  useEffect(() => {
    setRating(initialRating);
  }, [initialRating]);

  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-4xl",
    "3xl": "text-6xl",
  };

  const submitSelf = async (finalRating: number) => {
    const res = await postRatings(movieId, finalRating);
    const payload = res?.data?.data as {
      action: Action;
      movieId: number;
      rating: number | null;
    };

    // 서버 응답 action으로 분기
    if (payload) onAfterSubmit?.(payload);
  };

  const navigate = useNavigate();
  const handleStarClick = async (index: number, half: boolean) => {
    if (readonly) return;
    if (!isLogin) {
      await alert("로그인이 필요한 기능입니다.", "로그인하러 가기", () => {
        navigate("/login");
      });
      // toast(undefined, "로그인 필요한 기능", 2000);
      return;
    }
    const newRating = half ? index + 0.5 : index + 1;
    const isToggleOff = rating === newRating; // 같은 점수 재클릭 시 토글 해제
    const outRating = isToggleOff ? 0 : newRating;

    if (mode === "controlled") {
      // 부모 주도: UI는 즉시 업데이트할 필요 없음 (부모가 initialRating 갱신해 줄 것)
      onChange?.(newRating);
      onRatingChange?.(outRating);
    } else {
      // self 모드: 낙관적 업데이트 + 내부에서 API 호출
      const prev = rating;
      setRating(outRating);
      onRatingChange?.(outRating);
      try {
        // 서버에는 사용자가 클릭한 값 그대로 전달 (백엔드에서 동일값 재입력 시 삭제 토글 처리한다고 가정)
        await submitSelf(newRating);
      } catch (e) {
        // console.error("별점 저장 실패:", e);
        setRating(prev); // 실패 시 롤백
      }
    }
  };

  const renderStar = (index: number) => {
    const starValue = index + 1;
    const isFull = rating >= starValue;
    const isHalf = rating >= index + 0.5 && rating < starValue;

    return (
      <div key={index} className={`relative flex ${sizeClasses[size]}`}>
        <i className="ri-star-fill text-grayscale-20"></i>
        {(isFull || isHalf) && (
          <div
            className={`absolute top-0 left-0 h-full ${
              isHalf ? "w-1/2 overflow-hidden" : "w-full"
            }`}
          >
            <i className="ri-star-fill text-red-500"></i>
          </div>
        )}
        {!readonly && (
          <>
            <button
              type="button"
              onClick={() => handleStarClick(index, true)}
              className="absolute top-0 left-0 w-1/2 h-full opacity-0 cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleStarClick(index, false)}
              className="absolute top-0 right-0 w-1/2 h-full opacity-0 cursor-pointer"
            />
          </>
        )}
      </div>
    );
  };

  const ratingComments = [
    { score: 0.5, text: "🤢 최악이에요, 팝콘도 태운 맛" },
    { score: 1.0, text: "😖 정말 별로예요, 눅눅한 팝콘 같아요" },
    { score: 1.5, text: "🥱 끝까지 힘들었어요, 밍밍한 팝콘 수준" },
    { score: 2.0, text: "😕 아쉬웠어요, 식은 팝콘 느낌" },
    { score: 2.5, text: "😐 그냥 그랬어요, 평범한 팝콘 한 컵" },
    { score: 3.0, text: "🙂 볼만했어요, 따끈한 팝콘처럼 무난" },
    { score: 3.5, text: "😋 꽤 괜찮아요, 고소한 팝콘 같았어요" },
    { score: 4.0, text: "🤩 재밌게 봤어요, 갓 튀긴 팝콘 느낌" },
    { score: 4.5, text: "🥳 정말 좋았어요, 버터 듬뿍 팝콘" },
    { score: 5.0, text: "🏆 최고예요, 인생 최고의 팝콘!" },
  ];
  const currentComment =
    rating === 0
      ? "평점을 선택해주세요"
      : ratingComments
          .filter((c) => c.score <= rating)
          .sort((a, b) => b.score - a.score)[0]?.text ?? "";

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex items-center space-x-1">
        {Array.from({ length: 5 }, (_, i) => renderStar(i))}
        {showScore && (
          <span className="ml-2 text-sm text-gray-600">
            {rating.toFixed(1)}
          </span>
        )}
      </div>
      {showComment && (
        <p className="text-sm text-gray-700 pt-4">{currentComment}</p>
      )}
    </div>
  );
}
