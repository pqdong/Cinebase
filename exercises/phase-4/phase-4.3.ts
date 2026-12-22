// Exercise A — URL state architecture
// 1. The disadvantages are:
// - When the user navigates the browser back/forth/reload or share the page, the state of the filters and the result will be lost.
// - The Next.js server will not be able to render the page with the correct state.
// - Unnecessary API calls may be made.
// 2. The URL state architecture is a better approach because it allows the state of the filters and the result to be preserved in the URL. This means that when the user navigates back/forth/reload or share the page, the state will be preserved. Additionally, the Next.js server will be able to render the page with the correct state, and unnecessary API calls will be avoided.
// 3. Search and genre should remain local to allow the user to change them visually and without triggering a new API call immediately.
// 4. When actions are not involved in the URL state like add to watchlist, rating...
// Exercise A — URL state architecture

// Exercise B — Drizzle conditional filters
// async findPage(criteria: MovieSearchCriteria): Promise<Movie[]> {
//   const { page, pageSize, q, genre, minRating } = criteria;
//   const titleFilter = q
//     ? sql`${movies.title} ILIKE ${`%${escapeLikePattern(q)}%`} ESCAPE '!'`
//     : undefined;
//   const genreFilter = genre 
//     ? exists(
//       this.db
//         .select({
//           movieId: movieGenres.movieId,
//         })
//         .from(movieGenres)
//         .innerJoin(
//           genres,
//           eq(movieGenres.genreId, genres.id),
//         )
//         .where(
//           and(
//             eq(movieGenres.movieId, movies.id),
//             eq(genres.name, genre),
//           )
//         )
//     ) 
//     : undefined;
//   const minRatingFilter = minRating !== undefined
//     ? gte(movies.rating, `${minRating}`)
//     : undefined;

//     const rows = await this.db
//       .select({
//         id: movies.id,
//         tmdbId: movies.tmdbId,
//         title: movies.title,
//         rating: movies.rating,
//         releaseDate: movies.releaseDate,
//         posterPath: movies.posterPath,
//       })
//       .from(movies)
//       .where(
//         and(
//           titleFilter,
//           genreFilter,
//           minRatingFilter,
//         )
//       )
//       .orderBy(
//         sql`${movies.releaseDate} DESC NULLS LAST`,
//         desc(movies.id),
//       )
//       .limit(pageSize)
//       .offset((page - 1) * pageSize);

//   return rows.map(toDomainMovie);
// }
// Exercise B — Drizzle conditional filters

// Exercise C — React concurrency and debounce
// 1. setQuery occur inside startTransition.
// 2. setQuery should occur outside startTransition because it is a user input and should be updated immediately.
// 3. No, starTransition doesn't reduce number of requests. It only allows React to prioritize the update and avoid blocking the UI.
// 4. Debounce limit the number of requests by delaying the API call until the user has stopped typing for a certain amount of time.
// 5.
// const [query, setQuery] = useState('');
// const [isPending, startTransition] = useTransition();

// function handleChange(value: string) {
//   setQuery(value);

//   setTimeout(() => {
//     startTransition(() => {
//       router.replace(`/movies?q=${value}`);
//     });
//   }, 300)
// }
// Exercise C — React concurrency and debounce

// Exercise D — Senior-level race condition
// 1. The handleSearch could occur after 300ms.
// 2. Because the URL parameters might not be the latest.
// 3. The page parameter should reset to 1.
// 4. We should cancel the schedule to prevent stale state occur.
// 5. No, it doesn't. We need to use AbortSignal to cancel an already-started HTTP request.
// Exercise D — Senior-level race condition

// Exercise E — Dynamic genre API

// Exercise E — Dynamic genre API

// Exercise F — Practical implementation and senior-level review
// Exercise F — Practical implementation and senior-level review