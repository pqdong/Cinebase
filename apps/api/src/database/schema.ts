import { sql } from 'drizzle-orm';
import {
  pgTable,
  primaryKey,
  integer,
  text,
  date,
  numeric,
  timestamp,
  check,
} from 'drizzle-orm/pg-core';

export const movies = pgTable(
  'movies',
  {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),

    tmdbId: integer('tmdb_id').notNull().unique(),

    title: text('title').notNull(),

    overview: text('overview'),

    releaseDate: date('release_date', {
      mode: 'string'
    }),

    posterPath: text('poster_path'),

    rating: numeric('rating', {
      precision: 4,
      scale: 2
    }),

    tagline: text('tagline'),

    createdAt: timestamp('created_at', {
      withTimezone: true,
      mode: 'date'
    }).notNull().defaultNow(),

    updatedAt: timestamp('updated_at', {
      withTimezone: true,
      mode: 'date'
    }).notNull().defaultNow(),
  },
  table => [
    check('movies_tmdb_id_positive', sql`${table.tmdbId} > 0`),
    check('movies_title_not_empty', sql`LENGTH(BTRIM(${table.title})) > 0`),
    check('movies_rating_range', sql`${table.rating} BETWEEN 0 AND 10`),
  ],
);

export const genres = pgTable(
  'genres', {
    id: integer('id').primaryKey().generatedAlwaysAsIdentity(),

    tmdbId: integer('tmdb_id').notNull().unique(),

    name: text('name').notNull(),
  },
  table => [
    check('genres_tmdb_id_positive', sql`${table.tmdbId} > 0`),
  ]
);

export const movieGenres = pgTable(
  'movie_genres', {
    movieId: integer('movie_id').notNull().references(() => movies.id, { onDelete: 'cascade' }),

    genreId: integer('genre_id').notNull().references(() => genres.id, { onDelete: 'cascade' }),
  },
  table => [
    primaryKey({
      columns: [table.movieId, table.genreId],
    }),
  ],
);
