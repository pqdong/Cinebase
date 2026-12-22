import Link from 'next/link';
import { ListMoviesQuerySchema } from '@cinebase/api-contract';
import { getMovies } from '@/lib/api/movies';
import { getGenres } from '@/lib/api/genres';
import { MovieFilters } from '@/components/movies/movie-filters';
import { MovieGrid } from '@/components/movies/movie-grid';
import { MovieEmptyState } from '@/components/movies/movie-empty-state';
import '@/app/global.css';

type MoviesPageProps = {
  searchParams: Promise<{
    page?: string;
    q?: string;
    genre?: string | string[];
  }>
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const query = await searchParams;
  const parsedPage = ListMoviesQuerySchema.shape.page.safeParse(query.page);
  const parsedQuery = ListMoviesQuerySchema.shape.q.safeParse(query.q);
  const parsedGenre = ListMoviesQuerySchema.shape.genre.safeParse(query.genre);
  const page = parsedPage.success
    ? parsedPage.data
    : 1;
  const q = parsedQuery.success
    ? parsedQuery.data
    : undefined;
  const genre = parsedGenre.success
    ? parsedGenre.data
    : undefined;

  const result = await getMovies({ page, pageSize: 20, q, genre });
  const genresResult = await getGenres();

  const previousPageParams = new URLSearchParams({
    page: String(page - 1),
    ...(q ? { q } : {}),
    ...(genre ? { genre } : {}),
  });

  return (
    <main
      className="
        mx-auto min-h-screen max-w-7xl
        px-4 py-8
        sm:px-6 sm:py-12
        lg:px-8
      "
    >
      <header className="mb-8 space-y-2">
        <p className="text-xs font-medium uppercase tracking-widest text-primary">
          The movie collection
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Explore movies
        </h1>

        <p className="text-muted-foreground">
          Discover your next favorite film.
        </p>
      </header>

      <div className="mb-6">
        <MovieFilters genres={genresResult} />
      </div>

      <section aria-label="Movie catalog">
        {result.data.length > 0 ? (
          <MovieGrid movies={result.data} />
        ) : (
          <MovieEmptyState />
        )}
      </section>

      <nav
        aria-label="Movie pagination"
        className="mt-8 flex items-center gap-4"
      >
        {page > 1 && (
          <Link
            href={`/movies?${previousPageParams}`}
            className="
              rounded-md border px-4 py-2 text-sm
              hover:bg-accent
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-ring
            "
          >
            Previous page
          </Link>
        )}

        <span className="text-sm text-muted-foreground">
          Page {page}
        </span>
      </nav>
    </main>
  );
}
