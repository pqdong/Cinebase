import type { Movie } from '@/movies/domain/movie.js';

type MovieResponse = {
  id: number;
  tmdbId: number;
  title: string;
  rating: number | null;
  releaseDate: string | null;
  posterPath: string | null;
};

export function toMovieResponse(movie: Movie): MovieResponse {
  return {
    id: movie.id,
    tmdbId: movie.tmdbId,
    title: movie.title,
    rating: movie.rating,
    releaseDate: movie.releaseDate,
    posterPath: movie.posterPath,
  };
}
