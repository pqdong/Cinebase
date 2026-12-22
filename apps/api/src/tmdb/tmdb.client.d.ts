import { ConfigService } from '@nestjs/config';
import { type TmdbMovieDetailsDto } from './schemas/tmdb-movie.schema.js';
export declare class TmdbClient {
    private readonly config;
    constructor(config: ConfigService);
    getMovieDetails(tmdbId: number): Promise<TmdbMovieDetailsDto>;
}
