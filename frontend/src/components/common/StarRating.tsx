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

  const handleStarClick = (index: number) => {
    if (readonly || !onRatingChange) return;
    const newRating = index + 0.5;
    onRatingChange(rating === newRating ? 0 : newRating);
  };

  const renderStar = (index: number) => {
    const starValue = index + 1;
    const isHalf = rating >= index + 0.5 && rating < starValue;
    const isFull = rating >= starValue;

    return (
      <button
        key={index}
        onClick={() => handleStarClick(index)}
        disabled={readonly}
        className={`relative ${sizeClasses[size]} ${
          readonly ? "" : "cursor-pointer hover:text-red-500"
        } flex items-center justify-center`}
      >
        {/* 회색 기본 별 */}
        <i className="ri-star-fill text-custom-lightgray"></i>

        {/* 빨간 전체 별 */}
        {isFull && (
          <i className="ri-star-fill text-custom-red absolute inset-0"></i>
        )}

        {/* 빨간 반쪽 별 */}
        {isHalf && (
          <span className="absolute inset-0 w-1/2 overflow-hidden">
            <i className="ri-star-fill text-red-500"></i>
          </span>
        )}
      </button>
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
