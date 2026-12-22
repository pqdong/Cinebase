// Exercise A — CRUD and RETURNING
// 1.
// INSERT INTO movies (tmdb_id, title, rating)
// VALUES (99002, 'SQL Training Movie', 7.50) 
// RETURNING id, title;
// 2.
// UPDATE movies
// SET
//   rating = 8.20,
//   updated_at = NOW()
// WHERE tmdb_id = 99002
// RETURNING id, title, rating;
// 3.
// DELETE FROM movies
// WHERE tmdb_id = 99002
// RETURNING id, title;
// 
// RETURNING returns the rows that were affected by operation. It can be useful in our NestJS repository because we could return that info to the client to show the results.
// Exercise A — CRUD and RETURNING

// Exercise B — Filtering and sorting
// SELECT id, title, rating, release_date
// FROM movies
// WHERE rating >= 8.5 AND release_date IS NOT NULL AND title ILIKE '%a%'
// ORDER BY rating DESC NULLS LAST, id DESC
// LIMIT 10;
// Exercise B — Filtering and sorting

// Exercise C — Many-to-many relationships
// 1.
// SELECT m.id, m.title, m.rating, g.name AS genre
// FROM movies m
// INNER JOIN movie_genres mg
//   ON mg.movie_id = m.id
// INNER JOIN genres g
//   ON g.id = mg.genre_id
// WHERE g.name = 'Science Fiction';
// 2.
// SELECT m.id, m.title, m.rating, g.name AS genre
// FROM movies m
// LEFT JOIN movie_genres mg
//   ON mg.movie_id = m.id
// LEFT JOIN genre g
//   ON g.id = mg.genre_id
// ORDER BY m.id, g.name
// 3. To prevent inserting the same movie-genre relationship twice
// 4. Its relationships will be automatically removed
// Exercise C — Many-to-many relationships

// Exercise D — Pagination
// Query 1
// SELECT id, title, release_date, rating
// FROM movies m
// ORDER BY release_date DESC NULLS LAST, id DESC
// LIMIT 20 OFFSET 80;
// Query 2
// SELECT id, title, release_date, rating
// FROM movies m
// WHERE (release_date, id) < (DATE '2015-06-01', 500)
// ORDER BY release_date DESC, id DESC
// LIMIT 20
// A very large OFFSET can become expensive because PostgreSQL needs to process the skipped rows before returning the requested page.
// And the data might not be consistent if there are new movies inserted near the beginning of the sorted results.
// So keyset pagination can be more efficient because it prevent two things above.
// Exercise D — Pagination

// Exercise E — Senior-level SQL challenge
// That statement is not correct because the WHERE clause g.name = 'Action' eliminates movies without Action genre.
// We should remove the WHERE clause.
// Exercise E — Senior-level SQL challenge
// SELECT m.id, m.title, ag.genre AS action_genre
// FROM movies m
// LEFT JOIN (
//  SELECT mg.movie_id, g.name AS genre
//  FROM movie_genres mg
//  INNER JOIN genres g
//    ON g.id = mg.genre_id
//  WHERE g.name = 'Action'
// ) ag
// ORDER BY m.id;
// Exercise E — Senior-level SQL challenge

// Exercise F — API design reasoning
// SELECT m.id, m.title, m.release_date, m.rating
// FROM movies m
// WHERE EXISTS (
//  SELECT 1
//  FROM movie_genres mg
//  INNER JOIN genres g
//    ON mg.genre_id = g.id
//  WHERE g.name = $1 AND mg.movie_id = m.id
// )
// ORDER BY m.release_date DESC NULLS LAST, m.id DESC
// LIMIT $2 OFFSET $3
// Exercise F — API design reasoning