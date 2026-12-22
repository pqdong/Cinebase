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
export declare function mapTmdbMovie(dto: TmdbMovieDetailsDto): ImportedMovie;
