import { Injectable, Inject } from '@nestjs/common';
import { DATABASE } from '@/database/database.tokens.js';
import { TmdbClient } from '@/tmdb/tmdb.client.js';
import { MoviesRepository } from '@/movies/movies.repository.js';
import { GenresRepository } from '@/genres/genres.repository.js';
import { MovieGenresRepository } from '@/movie-genres/movie-genres.repository.js';
import { mapTmdbMovie } from '@/tmdb/mappers/tmdb-movie.mapper.js';

import type { CinebaseDatabase } from '@/database/database.module.js';

@Injectable()
export class MovieSyncService {
  constructor(
    @Inject(DATABASE) private readonly db: CinebaseDatabase,
    private readonly tmdbClient: TmdbClient,
    private readonly moviesRepository: MoviesRepository,
    private readonly genresRepository: GenresRepository,
    private readonly movieGenresRepository: MovieGenresRepository,
  ) {}

  async syncFromTmdb(tmdbId: number): Promise<{id: number, tmdbId: number}> {
    const dto = await this.tmdbClient.getMovieDetails(tmdbId);
    const importedMovie = mapTmdbMovie(dto);

    return this.db.transaction(async tx => {
      const savedMovie = await this.moviesRepository.upsertFromTmdb(importedMovie, tx);
      const genreIds = await this.genresRepository.upsertManyFromTmdb(importedMovie.genres, tx);
      
      await this.movieGenresRepository.replaceForMovie(savedMovie.id, genreIds, tx);

      return savedMovie;
    });
  }
}
