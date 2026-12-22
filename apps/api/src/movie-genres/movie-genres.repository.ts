import { Injectable, Inject } from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { DATABASE } from '@/database/database.tokens.js';
import { movieGenres } from '@/database/schema.js';

import type { CinebaseDatabase, CinebaseTransaction } from '@/database/database.module.js';

@Injectable()
export class MovieGenresRepository {
  constructor(@Inject(DATABASE) private readonly db: CinebaseDatabase) {}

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
