// frontend/src/components/common/movieList/RowMovieList.tsx

import RowMovieCard from './RowMovieCard';

interface Movie {
  id: string;
  title: string;
  posterUrl: string;
}

interface RowMovieListProps {
  movies: Movie[];
  onMovieClick: (movieId: string) => void;
  className?: string;
}

export default function RowMovieList({ movies, onMovieClick, className = '' }: RowMovieListProps) {
  return (
    <div className={`flex space-x-3 ${className}`}>
      {movies.map((movie) => (
        <RowMovieCard
          key={movie.id}
          title={movie.title}
          url={movie.posterUrl}
          onClick={() => onMovieClick(movie.id)}
        />
      ))}
    </div>
  );
}