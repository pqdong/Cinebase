import { z } from 'zod';
export declare const TmdbGenreSchema: z.ZodObject<{
    id: z.ZodNumber;
    name: z.ZodString;
}, z.core.$strip>;
export declare const TmdbMovieDetailsSchema: z.ZodObject<{
    id: z.ZodNumber;
    title: z.ZodString;
    overview: z.ZodString;
    release_date: z.ZodUnion<readonly [z.ZodISODate, z.ZodLiteral<"">]>;
    poster_path: z.ZodNullable<z.ZodString>;
    vote_average: z.ZodNumber;
    adult: z.ZodBoolean;
    genres: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        name: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type TmdbMovieDetailsDto = z.infer<typeof TmdbMovieDetailsSchema>;
