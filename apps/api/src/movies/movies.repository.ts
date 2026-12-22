import { Injectable, Inject } from '@nestjs/common';
import { and, desc, eq, exists, sql, gte } from 'drizzle-orm';

import { DATABASE } from '@/database/database.tokens.js';
import { movies, genres, movieGenres } from '@/database/schema.js';
import { toDomainMovie } from '@/movies/mappers/movie-record-mapper.js';

import type { CinebaseDatabase, CinebaseTransaction } from '@/database/database.module.js';
import type { Movie, MovieSearchCriteria } from '@/movies/domain/movie.js';
import type { ImportedMovie } from '@/tmdb/mappers/tmdb-movie.mapper.js';

function escapeLikePattern(value: string): string {
  return value.replace(/[!%_]/g, '!$&');
}

@Injectable()
export class MoviesRepository {
  constructor(@Inject(DATABASE) private readonly db: CinebaseDatabase) {}

  async findById(id: number): Promise<Movie | null> {
    const [row] = await this.db
      .select({
        id: movies.id,
        tmdbId: movies.tmdbId,
        title: movies.title,
        rating: movies.rating,
        releaseDate: movies.releaseDate,
        posterPath: movies.posterPath,
      })
      .from(movies)
      .where(eq(movies.id, id))
      .limit(1);

    return row ? toDomainMovie(row) : null;
  }

  async findPage(criteria: MovieSearchCriteria): Promise<Movie[]> {
    const { page, pageSize, q, genre, minRating } = criteria;
    const titleFilter = q
      ? sql`${movies.title} ILIKE ${`%${escapeLikePattern(q)}%`} ESCAPE '!'`
      : undefined;
    const genreFilter = genre 
      ? exists(
        this.db
          .select({
            movieId: movieGenres.movieId,
          })
          .from(movieGenres)
          .innerJoin(
            genres,
            eq(movieGenres.genreId, genres.id),
          )
          .where(
            and(
              eq(movieGenres.movieId, movies.id),
              eq(genres.name, genre),
            )
          )
      ) 
      : undefined;
    const minRatingFilter = minRating !== undefined
      ? gte(movies.rating, `${minRating}`)
      : undefined;

      const rows = await this.db
        .select({
          id: movies.id,
          tmdbId: movies.tmdbId,
          title: movies.title,
          rating: movies.rating,
          releaseDate: movies.releaseDate,
          posterPath: movies.posterPath,
        })
        .from(movies)
        .where(
          and(
            titleFilter,
            genreFilter,
            minRatingFilter,
          )
        )
        .orderBy(
          sql`${movies.releaseDate} DESC NULLS LAST`,
          desc(movies.id),
        )
        .limit(pageSize)
        .offset((page - 1) * pageSize);

    return rows.map(toDomainMovie);
  }

  async upsertFromTmdb(movie: ImportedMovie, tx: CinebaseTransaction): Promise<{id: number, tmdbId: number}> {
    const rating = movie.rating.toFixed(2);
    const values = {
        tmdbId: movie.tmdbId,
        title: movie.title,
        overview: movie.overview,
        rating,
        releaseDate: movie.releaseDate,
        posterPath: movie.posterPath,
      };

    const [saved] = await tx
      .insert(movies)
      .values(values)
      .onConflictDoUpdate({
        target: movies.tmdbId,
        set: {
          ...values,
          updatedAt: new Date(),
        },
      })
      .returning({
        id: movies.id,
        tmdbId: movies.tmdbId,
      });

    return saved;
  }

  async upsertManyFromTmdb(
    importedGenres: readonly ImportedMovie['genres'][number][],
    tx: CinebaseTransaction,
  ): Promise<Number[]> {
    const uniqueGenres = [
      ...new Map( importedGenres.map(genre => [
        genre.tmdbId,
        genre,
      ])).values()
    ];
    const ids: number[] = [];

    for (const genre of uniqueGenres) {
      const [saved] = await tx
        .insert(genres)
        .values({
          tmdbId: genre.tmdbId,
          name: genre.name,
        })
        .onConflictDoUpdate({
          target: genres.tmdbId,
          set: {
            name: genre.name,
          },
        })
        .returning({
          id: genres.id,
        });
      
      ids.push(saved.id);
    }

    return ids;
  }

  async replaceForMovie(
    movieId: number,
    genreIds: readonly number[],
    tx: CinebaseTransaction,
  ): Promise<void> {
    await tx
      .delete(movieGenres)
      .where(eq(movieGenres.movieId, movieId));
    
    const uniqueIds = [...new Set(genreIds)];

    if (uniqueIds.length === 0) {
      return;
    }

    await tx
      .insert(movieGenres)
      .values(
        uniqueIds.map(genreId => ({
          movieId,
          genreId
        })),
      );
  }
}
