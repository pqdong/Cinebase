import Image from 'next/image';
import { Film } from 'lucide-react';
import { getTmdbPosterUrl } from '@/lib/tmdb-image';

type MoviePosterProps = {
  title: string;
  posterPath: string | null;
};

export function MoviePoster({ title, posterPath }: MoviePosterProps) {
  const src = getTmdbPosterUrl(posterPath);

  return (
    <div
      className="relative aspect-[2/3] w-full overflow-hidden bg-muted"
    >
      {src ? (
        <Image
          src={src}
          alt={`Poster for ${title}`}
          fill
          sizes="
            (min-width: 1280px) 240px,
            (min-width: 1024px) 25vw,
            (min-width: 768px) 33vw,
            50vw
          "
          className="object-cover"
        />
      ) : (
        <div
          className="
            flex h-full flex-col items-center
            justify-center gap-2
            text-muted-foreground
          "
        >
          <Film
            className="size-10"
            aria-hidden="true"
          />

          <span className="text-xs">
            No poster available
          </span>
        </div>
      )}
    </div>
  );
}
