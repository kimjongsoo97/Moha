import { useNavigate } from "react-router-dom";
import ColMovieListItem from "../section/ColMovieListItem";

interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  country: string[];
  releaseYear: string;
  rating: number;
  genres?: string[];
  wishlisted?: boolean;
}

type Mode = "wishlist" | "ratings";

interface ColMovieListProps {
  movies: Movie[];
  wishlistedMovies: Set<string>;
  movieRatings: Record<string, number>;
  onWishlistToggle: (movieId: string) => void;
  onMovieClick: (movieId: string) => void;
  onRatingChange?: (id: string, rating: number) => void;
  mode?: Mode;
}

export default function ColMovieList({ movies, wishlistedMovies, movieRatings, onWishlistToggle, onMovieClick, onRatingChange, mode = "wishlist" }: ColMovieListProps) {
  const navigate = useNavigate();
  const empty = movies.length === 0;

  return (
    <div className="max-w-3xl mx-auto">
      {!empty ? (
        <div className="divide-y divide-gray-100">
          {movies.map((movie) => (
            <ColMovieListItem
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterUrl={movie.posterUrl}
              country={movie.country}
              releaseYear={movie.releaseYear}
              rating={movieRatings[movie.id] ?? movie.rating}
              genres={movie.genres || []}
              isWishlisted={movie.wishlisted !== undefined ? movie.wishlisted : wishlistedMovies.has(movie.id)}
              onWishlistToggle={onWishlistToggle}
              onClick={() => onMovieClick(movie.id)}
              onRatingChange={onRatingChange}
            />
          ))}
        </div>
      ) : (
        <EmptyState mode={mode} />
      )}
    </div>
  );
}

function EmptyState({ mode }: { mode: Mode }) {
  const isWishlist = mode === "wishlist";
  const icon = isWishlist ? "ri-heart-line" : "ri-user-star-line";
  const title = isWishlist ? "아직 찜한 영화가 없어요" : "아직 평가한 영화가 없어요";
  const desc = isWishlist ? "마음에 드는 영화를 찜해보세요!" : "영화를 평가하면 더 정확한 추천을 받을 수 있어요.";

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i className={`${icon} text-gray-400 text-2xl`} />
      </div>
      <p className="text-gray-500 text-center mb-2">{title}</p>
      <p className="text-gray-400 text-sm text-center">{desc}</p>
    </div>
  );
}
