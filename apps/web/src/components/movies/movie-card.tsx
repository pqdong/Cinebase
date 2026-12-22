
import type { MovieResponse } from '@cinebase/api-contract';
import { Star } from 'lucide-react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MoviePoster } from '@/components/movies/movie-poster';

type MovieCardProps = {
  movie: MovieResponse;
};

export function MovieCard({ movie }: MovieCardProps) {
  const releaseYear = movie.releaseDate?.slice(0, 4) ?? 'Unknown';

  return (
    <Card
      className="
        h-full gap-0 overflow-hidden
        rounded-xl py-0
      "
    >
      <MoviePoster
        title={movie.title}
        posterPath={movie.posterPath}
      />

      <CardContent className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <h2
          className="
            line-clamp-2 text-sm
            font-semibold leading-snug
            sm:text-base
          "
        >
          {movie.title}
        </h2>

        <div
          className="
            mt-auto flex flex-wrap
            items-center justify-between gap-2
          "
        >
          <span className="text-sm text-muted-foreground">
            {releaseYear}
          </span>

          {(movie.rating !== null && movie.rating !== undefined) ? (
            <Badge
              variant="secondary"
              className="gap-1"
            >
              <Star
                className="
                  size-3 fill-amber-400
                  text-amber-500
                "
                aria-hidden="true"
              />

              <span className="sr-only">
                Rating:
              </span>

              {movie.rating.toFixed(1)}
            </Badge>
          ) : (
            <span className="text-xs text-muted-foreground">
              Not rated
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
