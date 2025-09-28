import StarRating from "../common/StarRating";
import PosterPlaceholder from "@/assets/common/movie_poster_placeholder.svg?react";
import { buildPosterSources } from "@/utils/image";

interface ColMovieListItemProps {
  id: string;
  title: string;
  posterUrl: string;
  country?: string[];
  releaseYear: string;
  rating: number;
  isWishlisted: boolean;
  onWishlistToggle: (id: string) => void;
  onClick: () => void;
  genres?: string[];
  onRatingChange?: (id: string, newRating: number) => void;
}

export default function ColMovieListItem({ id, title, posterUrl, country, releaseYear, rating, isWishlisted, onWishlistToggle, onClick, genres, onRatingChange }: ColMovieListItemProps) {
  const visibleCountry = country && country.length > 0 ? (country.indexOf("KR") >= 0 ? "국내" : "국외") : null;

  const { src, srcSet, sizes, width, height } = buildPosterSources(posterUrl, 64);

  return (
    <div className="flex p-4 border-b border-gray-100 bg-white">
      <div className="w-16 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer" onClick={onClick}>
        {posterUrl ? (
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            alt={title}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <PosterPlaceholder className="w-full h-full object-cover object-top" />
        )}
      </div>

      <div className="flex-1 ml-3 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="flex-1 cursor-pointer" onClick={onClick}>
            <h3 className="font-bold text-gray-900 text-base leading-tight mb-1">{title}</h3>
            <p className="text-xs text-gray-600 mb-2">
              {visibleCountry}
              {visibleCountry && releaseYear && <span> • </span>}
              {releaseYear}
            </p>
          </div>

          <button onClick={() => onWishlistToggle(id)} className="ml-2 p-1 cursor-pointer">
            <div className="w-6 h-6 flex items-center justify-center">
              <i className={`ri-bookmark-${isWishlisted ? "fill" : "line"} text-2xl ${isWishlisted ? "text-red-500" : "text-gray-400"}`}></i>
            </div>
          </button>
        </div>

        <StarRating initialRating={rating} movieId={Number(id)} size="2xl" showScore={false} mode="controlled" onChange={(newRating) => onRatingChange?.(id, newRating)} />
      </div>
    </div>
  );
}
