'use client';

import { useState, useEffect, useRef, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, X, LoaderCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { GenresResponse } from '@cinebase/api-contract';

const SEARCH_DELAY = 300;

type MovieFiltersProps = {
  genres: GenresResponse
}

type Filters = {
  q: string;
  genre: string;
}

function readFilter(
  params: Pick<URLSearchParams, 'getAll'>,
  key: string,
): string {
  const values = params.getAll(key);

  if (values.length !== 1) {
    return '';
  }

  const value = values[0]?.trim() || '';

  return value.length <= 100 ? value : '';
}

export function MovieFilters({ genres }: MovieFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const committedQuery = readFilter(searchParams, 'q');
  const committedGenre = readFilter(searchParams, 'genre');

  const [draft, setDraft] = useState<Filters>({
    q: committedQuery,
    genre: committedGenre,
  });

  const [isPending, startTransition] = useTransition();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelScheduledSearch() {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPending || timerRef.current !== null) {
      return;
    }

    setDraft(current => {
      if (current.q === committedQuery && current.genre === committedGenre) {
        return current;
      }

      return {
        q: committedQuery,
        genre: committedGenre,
      };
    });
  }, [committedQuery, committedGenre, isPending]);

  useEffect(() => {
    function handlePopState() {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      const params = new URLSearchParams(window.location.search);

      setDraft({
        q: readFilter(params, 'q'),
        genre: readFilter(params, 'genre'),
      });
    }

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  function navigate(next: Filters) {
    const params = new URLSearchParams(window.location.search);
    const q = next.q.trim();

    if (q) {
      params.set('q', q);
    } else {
      params.delete('q');
    }

    if (next.genre) {
      params.set('genre', next.genre);
    } else {
      params.delete('genre');
    }

    params.delete('page');

    const queryString = params.toString();
    const href = queryString ? `${pathname}?${queryString}` : pathname;

    startTransition(() => {
      router.replace(href, { scroll: false });
    });
  }

  function handleSearchChange(value: string) {
    const next = {
      ...draft,
      q: value,
    };

    setDraft(next);
    cancelScheduledSearch();

    timerRef.current = setTimeout(() => {
      navigate(next);
      timerRef.current = null;
    }, SEARCH_DELAY);
  }

  function handleGenreChange(value: string) {
    const next = {
      ...draft,
      genre: value,
    };

    setDraft(next);
    cancelScheduledSearch();
    navigate(next);
  }

  function handleReset() {
    const next = {
      q: '',
      genre: '',
    };

    cancelScheduledSearch();
    setDraft(next);
    navigate(next);
  }

  return (
    <div className="space-y-2">
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          cancelScheduledSearch();
          navigate(draft);
        }}
      >
        <div className="relative flex-1">
          <Search
            className="
              pointer-events-none absolute
              left-3 top-1/2 size-4
              -translate-y-1/2
              text-muted-foreground
            "
            aria-hidden="true"
          />

          <Input
            type="search"
            aria-label="Search movies"
            placeholder="Search movies..."
            value={draft.q}
            maxLength={100}
            onChange={(event) =>
              handleSearchChange(event.target.value)
            }
            className="pl-9"
          />
        </div>

        <select
          aria-label="Filter by genre"
          value={draft.genre}
          onChange={(event) =>
            handleGenreChange(event.target.value)
          }
          className="
            h-9 rounded-md border border-input
            bg-background px-3 text-sm
            text-foreground shadow-sm
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-ring
            sm:w-48
          "
        >
          <option value="">All genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.name}>
              {genre.name}
            </option>
          ))}

          {draft.genre &&
            !genres.some(
              (genre) => genre.name === draft.genre,
            ) && (
              <option value={draft.genre}>
                {draft.genre}
              </option>
            )}
        </select>

        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
        >
          <X className="size-4" aria-hidden="true" />
          Reset
        </Button>
      </form>

      <div
        role="status"
        className="
          flex min-h-5 items-center gap-2
          text-xs text-muted-foreground
        "
      >
        {isPending && (
          <>
            <LoaderCircle
              className="size-3 animate-spin"
              aria-hidden="true"
            />
            Updating movies...
          </>
        )}
      </div>
    </div>
  );
}
