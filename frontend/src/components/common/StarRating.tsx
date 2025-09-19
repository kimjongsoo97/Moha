import { useState, useEffect } from "react";
import { postRatings } from "@/apis/ratingsApi"; // API 함수를 직접 import

// Props 인터페이스를 이렇게 수정합니다.
interface StarRatingProps {
  initialRating?: number; // 'rating' -> 'initialRating', 선택적으로 변경
  movieId: number;        // 영화 ID를 필수로 받음
  readonly?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  showScore?: boolean;
  onRatingChange?: (newRating: number) => void; // 부모에게 알림만 주는 선택적 prop
}

export default function StarRating({
  initialRating = 0,
  movieId,
  readonly = false,
  size = "md",
  showScore = true,
  onRatingChange, // 선택적 prop
}: StarRatingProps) {
  // 1. 내부에서 별점 상태를 직접 관리합니다.
  const [rating, setRating] = useState(initialRating);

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

    const finalRating = rating === newRating ? 0 : newRating;
    setRating(finalRating); // UI를 즉시 업데이트

    try {
      // movieId를 사용해 직접 API 호출
      const res = await postRatings(movieId, finalRating);
      console.log(res.data.data)
      console.log("평점 저장 성공:", finalRating);
      // 부모 컴포넌트가 알림을 받아야 하면, 여기서 호출해줍니다.
      if (onRatingChange) {
        onRatingChange(finalRating);
      }
    } catch (e:any) {
      console.log(e.response.data.data);
      console.error("평점 저장 실패:", e);
      setRating(rating); // 실패 시 이전 상태로 롤백
    }
  };

  // 4. 클릭 핸들러가 내부 함수를 호출하도록 수정합니다.
  const handleStarClick = (index: number, half: boolean) => {
    const newRating = half ? index + 0.5 : index + 1;
    handleRatingChange(newRating);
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

  return (
    <div className="flex items-center space-x-1">
      {Array.from({ length: 5 }, (_, i) => renderStar(i))}
      {showScore && (
        <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
