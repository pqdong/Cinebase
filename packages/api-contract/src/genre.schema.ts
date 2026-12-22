import { z } from 'zod';

export const GenreResponseSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
});

export type GenreResponse = z.infer<typeof GenreResponseSchema>;

export const GenresResponseSchema = z.array(GenreResponseSchema);

export type GenresResponse = z.infer<typeof GenresResponseSchema>;
