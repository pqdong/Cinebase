import type { TmdbMovieDetailsDto } from '../schemas/tmdb-movie.schema.js';

export type ImportedMovie = {
  tmdbId: number;
  title: string;
  overview: string | null;
  releaseDate: string | null;
  posterPath: string | null;
  rating: number;
  adult: boolean;
  genres: ReadonlyArray<{
    tmdbId: number;
    name: string;
  }>;
};

export function mapTmdbMovie(dto: TmdbMovieDetailsDto): ImportedMovie {
  return {
    tmdbId: dto.id,
    title: dto.title,
    overview: dto.overview.trim() || null,
    releaseDate: dto.release_date === '' ? null : dto.release_date,
    posterPath: dto.poster_path,
    rating: dto.vote_average,
    adult: dto.adult,
    genres: dto.genres.map(genre => ({
      tmdbId: genre.id,
      name: genre.name,
    })),
  };
};
