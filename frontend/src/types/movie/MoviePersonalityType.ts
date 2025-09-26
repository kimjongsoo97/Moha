// frontend/src/types/movie/MoviePersonalityType.ts

export interface MoviePersonalityType {
  id: string;
  name: string;
  emoji: string;
  description: string;
  characteristics: string[];
  imagePath: string;
  userGenre: string[];
  recommendedMovies: {
    id?: string;
    movieId?: string | number;
    title: string;
    posterUrl: string;
  }[];
  compatibility: {
    best: { type: string; percentage: number };
    good: { type: string; percentage: number };
    worst: { type: string; percentage: number };
  };
}
