interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  showScore?: boolean;
}

export default function StarRating({
  rating,
  onRatingChange,
  readonly = false,
  size = "md",
  showScore = true,
}: StarRatingProps) {
  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-4xl",
    "3xl": "text-6xl",
  };

  const handleStarClick = (index: number, half: boolean) => {
    if (readonly || !onRatingChange) return;
    const newRating = half ? index + 0.5 : index + 1;
    onRatingChange(rating === newRating ? 0 : newRating);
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
        {!readonly && onRatingChange && (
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
