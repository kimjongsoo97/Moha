import { useState, useEffect } from "react";
import { postRatings } from "@/apis/ratingsApi"; // API 함수를 직접 import
import { useUserStore } from "@/stores/userStore";

// Props 인터페이스를 이렇게 수정합니다.
interface StarRatingProps {
  initialRating?: number; // 'rating' -> 'initialRating', 선택적으로 변경
  movieId: number; // 영화 ID를 필수로 받음
  readonly?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  showScore?: boolean;
  showComment?: boolean;
  onRatingChange?: (newRating: number) => void; // 부모에게 알림만 주는 선택적 prop
}

export default function StarRating({
  initialRating = 0,
  movieId,
  readonly = false,
  size = "md",
  showScore = true,
  showComment = false,
  onRatingChange, // 선택적 prop
}: StarRatingProps) {
  
  const { isLogin } = useUserStore();

  // 1. 내부에서 별점 상태를 직접 관리합니다.
  const [rating, setRating] = useState(initialRating);

  // 한 줄 평 매핑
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

  // 2. 부모로부터 받은 initialRating이 바뀌면 내부 상태도 업데이트합니다.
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

  // 3. API를 호출하는 함수를 컴포넌트 내부에 만듭니다.
  const handleRatingChange = async (newRating: number) => {
    if (readonly) return;

    try {
      // movieId를 사용해 직접 API 호출
      const res = await postRatings(movieId, newRating);
      console.log(res.data.data);
      if (res.data.data.action == "CREATED" || "UPDATED") {
        console.log("평점 저장 성공:", newRating);
      } else if (res.data.data.action == "DELETED") {
        console.log("평점 삭제");
      }
      // 부모 컴포넌트가 알림을 받아야 하면, 여기서 호출해줍니다.
      if (onRatingChange) {
        onRatingChange(newRating);
      }
    } catch (e: any) {
      console.error("평점 저장 실패:", e);
      setRating(rating); // 실패 시 이전 상태로 롤백
    }
  };

  // 4. 클릭 핸들러가 내부 함수를 호출하도록 수정합니다.
  const handleStarClick = (index: number, half: boolean) => {
    if (!isLogin) {
      alert("로그인이 필요한 기능입니다");
      return;
    }
    const newRating = half ? index + 0.5 : index + 1;
    handleRatingChange(newRating);

    const finalRating = rating === newRating ? 0 : newRating;
    setRating(finalRating); // UI를 즉시 업데이트
  };

  const renderStar = (index: number) => {
    const starValue = index + 1;
    const isFull = rating >= starValue;
    const isHalf = rating >= index + 0.5 && rating < starValue;

    return (
      <div key={index} className={`relative flex ${sizeClasses[size]}`}>
        {/* 회색 별 배경 */}
        <i className="ri-star-fill text-custom-lightgray"></i>

        {/* 빨간 별 */}
        {(isFull || isHalf) && (
          <div
            className={`absolute top-0 left-0 h-full ${
              isHalf ? "w-1/2 overflow-hidden" : "w-full"
            }`}
          >
            <i className="ri-star-fill text-red-500"></i>
          </div>
        )}

        {/* 클릭 영역 */}
        {!readonly && (
          <>
            {/* 왼쪽 반 영역 클릭 */}
            <button
              type="button"
              onClick={() => handleStarClick(index, true)}
              className="absolute top-0 left-0 w-1/2 h-full opacity-0 cursor-pointer"
            />
            {/* 오른쪽 반 영역 클릭 */}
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

  /** 현재 rating 값에 맞는 코멘트 계산 */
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

      {/* ✅ showComment가 true일 때만 렌더 */}
      {showComment && (
        <p className="text-sm text-gray-700 pt-4">{currentComment}</p>
      )}
    </div>
  );
}
