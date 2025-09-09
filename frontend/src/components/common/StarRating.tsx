
interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export default function StarRating({ 
  rating, 
  onRatingChange, 
  readonly = false, 
  size = 'md' 
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-4xl'
  };

  const handleStarClick = (starIndex: number) => {
    if (readonly || !onRatingChange) return;
    
    const newRating = starIndex + 0.5;
    if (rating === newRating) {
      onRatingChange(0);
    } else {
      onRatingChange(newRating);
    }
  };

  const renderStar = (index: number) => {
    const starValue = index + 1;
    const isHalfFilled = rating >= index + 0.5 && rating < starValue;
    const isFilled = rating >= starValue;

    return (
      <button
        key={index}
        onClick={() => handleStarClick(index)}
        disabled={readonly}
        className={`${sizeClasses[size]} ${readonly ? '' : 'cursor-pointer hover:text-yellow-400'} ${
          isFilled ? 'text-yellow-400' : isHalfFilled ? 'text-yellow-400' : 'text-gray-300'
        }`}
      >
        <i className={`${isFilled ? 'ri-star-fill' : isHalfFilled ? 'ri-star-half-fill' : 'ri-star-line'}`}></i>
      </button>
    );
  };

  return (
    <div className="flex items-center space-x-1">
      {[...Array(5)].map((_, index) => renderStar(index))}
      <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
    </div>
  );
}
