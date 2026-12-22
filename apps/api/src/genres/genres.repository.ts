import { Injectable, Inject } from '@nestjs/common';
import { DATABASE } from '@/database/database.tokens.js';
import { genres } from '@/database/schema.js';
import { asc } from 'drizzle-orm';

import type { CinebaseDatabase, CinebaseTransaction } from '@/database/database.module.js';
import type { ImportedMovie } from '@/tmdb/mappers/tmdb-movie.mapper.js';
import type { Genre } from '@/genres/domain/genre.js';

@Injectable()
export class GenresRepository {
  constructor(@Inject(DATABASE) private readonly db: CinebaseDatabase) {}

  async findAll(): Promise<Genre[]> {
    const rows = await this.db
      .select({
        id: genres.id,
        name: genres.name,
      })
      .from(genres)
      .orderBy(asc(genres.name));

    return rows;
  }

  async upsertManyFromTmdb(
    importedGenres: readonly ImportedMovie['genres'][number][],
    tx: CinebaseTransaction,
  ): Promise<number[]> {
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
}
