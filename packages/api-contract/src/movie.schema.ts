import { z } from 'zod';
import { GenresResponseSchema } from './genre.schema.js';

function positiveIntegerValue(max: number, defaultValue: number) {
  return z.preprocess(
    value => typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value,
    z.number().int().min(1).max(max),
  ).default(defaultValue);
}

const optionalTextQuery = z
  .string()
  .trim()
  .max(100)
  .transform(value => value || undefined)
  .optional();

export const ListMoviesQuerySchema = z.object({
  page: positiveIntegerValue(100000, 1),
  pageSize: positiveIntegerValue(100, 20),
  q: optionalTextQuery,
  genre: optionalTextQuery,
  minRating: positiveIntegerValue(10, 0).optional(),
});

export type ListMoviesQuery = z.infer<typeof ListMoviesQuerySchema>;

export const MovieResponseSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  rating: z.number().min(0).max(10).optional(),
  releaseDate: z.string().optional(),
  posterPath: z.string().nullable(),
});

export type MovieResponse = z.infer<typeof MovieResponseSchema>;

export const MoviesResponseSchema = z.array(MovieResponseSchema);

export type MoviesResponse = z.infer<typeof MoviesResponseSchema>;

export const MovieDetailsResponseSchema = MovieResponseSchema.extend({
  overview: z.string().nullable(),
  genres: GenresResponseSchema,
});

export type MovieDetailsResponse = z.infer<typeof MovieDetailsResponseSchema>;

export const MovieIdParamSchema = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform(Number)
  .pipe(
    z.number()
      .int()
      .min(1)
      .max(2147483647),
  )

export const MoviesPageResponseSchema = z.object({
  data: MoviesResponseSchema,
  page: z.number().int().min(1).max(100000).positive(),
  pageSize: z.number().int().min(10).max(100).positive(),
});

export type MoviesPageResponse = z.infer<typeof MoviesPageResponseSchema>;
