import { movies } from '@/database/schema.js'

import type { Movie } from '@/movies/domain/movie.js';

export type MovieRecord = Pick<
  typeof movies.$inferSelect,
  'id' | 'tmdbId' | 'title' | 'rating' | 'releaseDate' | 'posterPath'
>;

export function parseRating(value: string | null): number | null {
  if (value === null) {
    return null;
  }

  if (value.trim() === '') {
    throw new Error('Invalid movie rating');
  }

  const rating = Number(value);

  if (!Number.isFinite(rating) || rating < 0 || rating > 10) {
    throw new Error('Invalid movie rating');
  }

  return rating;
}

export function toDomainMovie(row: MovieRecord): Movie {
  return {
    id: row.id,
    tmdbId: row.tmdbId,
    title: row.title,
    rating: parseRating(row.rating),
    releaseDate: row.releaseDate,
    posterPath: row.posterPath,
  };
}
