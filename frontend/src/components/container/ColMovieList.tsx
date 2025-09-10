import React from 'react';
import { useNavigate } from 'react-router-dom';
import ColMovieListItem from '../section/ColMovieListItem';

interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  country: string;
  releaseYear: string;
  rating: number;
}

interface ColMovieListProps {
  movies: Movie[];
  wishlistedMovies: Set<string>;
  movieRatings: Record<string, number>;
  onWishlistToggle: (movieId: string) => void;
  onRatingChange: (movieId: string, rating: number) => void;
  onMovieClick: (movieId: string) => void;
}

export default function ColMovieList({
  movies,
  wishlistedMovies,
  movieRatings,
  onWishlistToggle,
  onRatingChange,
  onMovieClick,
}: ColMovieListProps) {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto">
      {movies.length > 0 ? (
        <div className="divide-y divide-gray-100">
          {movies.map((movie) => (
            <ColMovieListItem
              key={movie.id}
              id={movie.id}
              title={movie.title}
              posterUrl={movie.posterUrl}
              country={movie.country}
              releaseYear={movie.releaseYear}
              rating={movieRatings[movie.id] || movie.rating}
              isWishlisted={wishlistedMovies.has(movie.id)}
              onWishlistToggle={onWishlistToggle}
              onRatingChange={onRatingChange}
              onClick={() => onMovieClick(movie.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <i className="ri-heart-line text-gray-400 text-2xl"></i>
          </div>
          <p className="text-gray-500 text-center mb-2">아직 찜한 영화가 없어요</p>
          <p className="text-gray-400 text-sm text-center">마음에 드는 영화를 찜해보세요!</p>
        </div>
      )}
    </div>
  );
}
