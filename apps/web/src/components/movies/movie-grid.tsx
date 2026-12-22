import type { MovieResponse } from '@cinebase/api-contract';
import { MovieCard } from '@/components/movies/movie-card';

type MovieGridProps = {
  movies: readonly MovieResponse[];
};

export function MovieGrid({ movies}: MovieGridProps) {
  return (
    <ul
      className="
        grid grid-cols-2 gap-4
        md:grid-cols-3
        lg:grid-cols-4 lg:gap-6
        xl:grid-cols-5
      "
    >
      {movies.map((movie) => (
        <li key={movie.id} className="min-w-0">
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}
