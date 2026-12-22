CREATE TABLE movies(
  id INTEGER GENERATED ALWAYS as IDENTITY PRIMARY KEY,
  tmdb_id INTEGER NOT NULL UNIQUE,
  title TEXT NOT NULL,
  overview TEXT,
  release_date DATE,
  poster_path TEXT,
  rating NUMERIC(4,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT movie_tmdb_id_positive
    CHECK (tmdb_id > 0),

  CONSTRAINT movie_title_not_empty
    CHECK (LENGTH(BTRIM(title)) > 0),

  CONSTRAINT movie_rating_range
    CHECK (rating BETWEEN 0 and 10)
);

CREATE TABLE genres(
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,

  CONSTRAINT genres_name_not_empty
    CHECK (LENGTH(BTRIM(name)) > 0)
);

CREATE TABLE movie_genres(
  movie_id INTEGER NOT NULL
    REFERENCES movies(id) ON DELETE CASCADE,

  genre_id INTEGER NOT NULL
    REFERENCES genres(id) ON DELETE CASCADE,

  PRIMARY KEY (movie_id, genre_id)
);
