// Exercise A — Type inference
// 1. Because the id will be auto generate when insterting a new movie.
// 2. Because drizzle prepresent PostgreSQL NUMERIC as string. It help preserve decimal precision.
// 3. Drizzle will automatically map the numeric to string.
// Exercise A — Type inference

// Exercise B — CRUD operations
// 1.
// const inserted = await db
//  .insert(movies)
//  .values({
//    tmdbId: 990004,
//    title: 'Drizzle Exercise',
//    rating: '7.80'
//  })
//  .returning({
//    id: movies.id,
//    title: movies.title,
//  });
// 2.
// const updated = await db
//  .update(movies)
//  .set({
//    rating: '8.50'
//  })
//  .where(eq(movies.tmdbId, 990004))
//  .returning({
//    id: movies.id,
//    rating: movies.rating,
//  });
// 3.
// const deleted = await db
//  .delete(movies)
//  .where(eq(movies.tmdbId, 990004))
//  .returning({
//    title: movies.title,
//  });
// Exercise B — CRUD operations

// Exercise C — Repository design
// In this code, the problems are the controller injects the database and does the SQL query data (findAll). 
// The controller should handles HTTP requests, convert db records to public API responses.
// The service should injects the repository and call respository's methods.
// The repository should injects db and does SQL the query data.
// Exercise C — Repository design

// Exercise D — Database-to-domain mapping
type MovieRow = {
  id: number;
  title: string;
  releaseDate: string | null;
  rating: string | null;
};

type Movie = {
  id: number;
  title: string;
  releaseDate: string | null;
  rating: number | null;
};
function toDomainMovie(row: MovieRow): Movie {
  // Your implementation
  return {
    id: row.id,
    title: row.title,
    releaseDate: row.releaseDate,
    rating: row.rating !== null ? Number(row.rating) : null,
  };
}
// Exercise D — Database-to-domain mapping

// Exercise E — Query translation
// const result = await db
//   .select({
//     id: movies.id,
//     title: movies.title,
//     rating: movies.rating,
//   })
//   .from(movies)
//   .where(and(eq(movies.rating, 8.5), gt(movies.rating, 8.5), isNotNull(movies.rating)))
//   .orderBy(desc(movies.release_date), desc(movies.id))
//   .limit(20);
// Exercise E — Query translation

// Exercise F — Senior-level architectural challenge
// I wouldn' approve that statement. Drizzle guarantee type safety to construct SQL, it doesn't replace SQL. PostgreSQL constrains still enforce data integrity and runtime validation is needed in controllers when working with external TMDB data.
// Exercise F — Senior-level architectural challenge

// Follow-up A — Type inference
// TypeScript will report a type error because the expected type of rating is string | null | undefined, not number.
// That changes the TypeScript representation to a number-based mapping.
// Follow-up A — Type inference

// Follow-up D — Runtime mapping
function parseRating(value: string | null): number | null {
  // Your implementation
  let result: number | null = null;

  if (value === null) {
    return null;
  }

  if (value.trim() === '') {
    throw new Error('Invalid rating');
  }

  result = Number(value);

  if (!Number.isFinite(result)) {
    throw new Error('Invalid rating');
  }

  return result;
}
// Follow-up D — Runtime mapping

// Follow-up E — Drizzle query
// const result = await db
//  .select({
//    id: movies.id,
//    title: movies.title,
//    rating: movies.rating,
//  })
//  .from(movies)
//  .where(
//    and(
//      gte(movies.rating, 9),
//      isNotNull(movies.releaseDate)
//    )
//  )
//  .orderBy(desc(movies.releaseDate), desc(movies.id))
//  .limit(10);
// Follow-up E — Drizzle query