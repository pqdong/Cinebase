import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { TmdbMovieDetailsSchema, type TmdbMovieDetailsDto } from './schemas/tmdb-movie.schema.js';

import { TmdbHttpError, TmdbPayloadError } from './tmdb.error.js';

@Injectable()
export class TmdbClient {
  constructor(private readonly config: ConfigService) {}

  async getMovieDetails(tmdbId: number): Promise<TmdbMovieDetailsDto> {
    if (!Number.isSafeInteger(tmdbId) || tmdbId <= 0) {
      throw new Error('Invalid TMDB movie ID');
    }

    const token = this.config.get<string>('TMDB_READ_ACCESS_TOKEN');

    if (!token) {
      throw new Error('TMDB_READ_ACCESS_TOKEN is missing');
    }

    const url = new URL(`https://api.themoviedb.org/3/movie/${tmdbId}`);

    url.searchParams.set('language', 'en-US');

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json'
      },
      signal: AbortSignal.timeout(8000),
    })

    if (!response.ok) {
      throw new TmdbHttpError(response.status);
    }

    const raw: unknown = await response.json();
    const result = TmdbMovieDetailsSchema.safeParse(raw);

    if (!result.success) {
      throw new TmdbPayloadError()
    }

    return result.data;
  }
}
