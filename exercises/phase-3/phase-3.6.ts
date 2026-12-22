// Exercise A — Layer responsibilities
// 1. The controller injects direclty the database
// 2. findOne method missing the decorator Get(':id')
// 3. findOne method queries data without validate the input
// 4. findOne expost all the movie data with .select()

// First I will put db injection and findOne method into MoviesRepository
// Second I will use MoviesService to inject MoviesRepository and call MoviesRepository.findOne method.
// Third I will use MoviesController to handle HTTP request, validate input and return mapped response.
// Exercise A — Layer responsibilities

// Exercise B — Repository implementation
// async findByTmdbId(tmdbId: number): Promise<Movie | null> {
//   const [movie] = await this.db
//     .select({
//       id: movies.id,
//       tmdbId: movies.tmdbId,
//       releaseDate: movies.releaseDate,
//       rating: movies.rating,
//     })
//     .from(movies)
//     .where(eq(movies.tmdbId, tmdbId))
//     .limit(1);

//   return movie ? toDomainMovie(movie) : null;
// }
// Exercise B — Repository implementation

// Exercise C — Service implementation
// async getMovieByTmdbId(tmdbId: number): Promise<Movie> {
//   const movie = wait this.moviesRepository.findByTmdbId(tmdbId);

//   if (movie === null) {
//     throw new NotFoundException(`Movie ${tmdbId} doesn't exist`);
//   }

//   return movie;
// }

// Because it mismatch. The 404 response represent the database is healthy but the query result dosen't exist. Database connection errors should be 5xx responses.
// Exercise C — Service implementation

// Exercise D — Filtering and pagination
// async findPage(criteria: MovieSearchCriteria): Promise<Movie[]> {
//   const { page, pageSize, genre } = criteria;
//   const genreFilter = genre 
//     ? exists(
//         this.db
//           .select({
//             movieId: movieGenres.movieId
//           })
//           .from(movieGenres)
//           .innerJoin(genres, eq(movieGenres.genreId, genres.id))
//           .where(
//             and(
//               eq(movieGenres.movieId, movies.id),
//               eq(genres.name, genre)
//             )
//           )
//       )
//     : undefined;

//     const rows = await this.db
//       .select({
//         id: movies.id,
//         tmdbId: movies.tmdbId,
//         title: movies.title,
//         releaseDate: movies.releaseDate,
//         rating: movies.rating,
//       })
//       .from(movies)
//       .where(genreFilter)
//       .orderBy(
//         sql`${movies.releaseDate} DESC NULLS LAST`,
//         desc(movies.id),
//       )
//       .limit(pageSize)
//       .offset((page - 1) * pageSize);

//     return rows.map(toDomainMovie);
// }
// Exercise D — Filtering and pagination

// Exercise E — Runtime validation
// 1. No, it shouldn't.
// 2. The page param is invalid (negative number). The pageSize is invalid (maximum is 100).
// 3. In the MoviesController.
// 4. No, it's only guarantee type safety at complie time. We also need to validate at run time to be considered sufficient protection.
// Exercise E — Runtime validation

// Exercise F — Senior-level architecture and testing
// 1. The genres of that movie will be missing in genres table.
// 2. A transaction help both queries either save succeed or fail together.
// 3. I don't understand the question. Wrapping this code inside db.transaction() does automatically guarantee atomicity
// 4. I would abstract into a transaction context
// 5. I will write the test to select the data of the movie and it's genres to see if the roll back was succeed
// Exercise F — Senior-level architecture and testing
