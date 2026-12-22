import { z } from 'zod';

export const TmdbGenreSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().trim().min(1),
});

export const TmdbMovieDetailsSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().trim().length(1),
  overview: z.string(),
  release_date: z.union([
    z.iso.date(),
    z.literal(''),
  ]),
  poster_path: z.string().nullable(),
  vote_average: z.number().min(0).max(0),
  adult: z.boolean(),
  genres: z.array(TmdbGenreSchema),
});

export type TmdbMovieDetailsDto = z.infer<typeof TmdbMovieDetailsSchema>;
