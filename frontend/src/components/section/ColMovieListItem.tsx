import StarRating from "../common/StarRating";
import PosterPlaceholder from "@/assets/common/movie_poster_placeholder.svg?react";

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

function buildPosterSources(posterUrl?: string) {
  if (!posterUrl) return { src: "", srcSet: undefined as string | undefined, sizes: undefined as string | undefined };

  // TMDB 패턴 감지: 풀 URL 또는 /t/p/ 경로
  const isTmdb = /image\.tmdb\.org\/t\/p\/|^\/t\/p\//.test(posterUrl);
  if (!isTmdb) {
    return {
      src: posterUrl,
      srcSet: undefined,
      sizes: undefined,
    };
  }

  // posterUrl이 풀 경로가 아니라면(예: /t/p/…): base 붙이기
  const toFull = (size: string) =>
    posterUrl.startsWith("/t/p/") ? `https://image.tmdb.org/t/p/${size}${posterUrl.replace("/t/p/", "/")}` : posterUrl.replace(/\/t\/p\/(w\d+|original)\//, `/t/p/${size}/`);

  const src = toFull("w185");
  const srcSet = [`${toFull("w92")} 92w`, `${toFull("w154")} 154w`, `${toFull("w185")} 185w`, `${toFull("w342")} 342w`].join(", ");
  const sizes = "64px"; // 컨테이너 고정폭

  return { src, srcSet, sizes };
}

export default function ColMovieListItem({ id, title, posterUrl, country, releaseYear, rating, isWishlisted, onWishlistToggle, onClick, genres, onRatingChange }: ColMovieListItemProps) {
  const visibleCountry = country && country.length > 0 ? (country.indexOf("KR") >= 0 ? "국내" : "국외") : null;

  const { src, srcSet, sizes } = buildPosterSources(posterUrl);

  return (
    <div className="flex p-4 border-b border-gray-100 bg-white">
      <div className="w-16 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer" onClick={onClick}>
        {posterUrl !== null ? (
          <img src={src} srcSet={srcSet} sizes={sizes} loading="lazy" decoding="async" fetchPriority="low" alt={title} className="w-full h-full object-cover object-top" />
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
