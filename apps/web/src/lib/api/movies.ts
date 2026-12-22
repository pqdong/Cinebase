import 'server-only';

import { MoviesPageResponseSchema, type ListMoviesQuery } from '@cinebase/api-contract';

export async function getMovies(params: ListMoviesQuery) {
  const apiUrl = process.env.CINEBASE_API_URL;

  if (!apiUrl) {
    throw new Error('CINEBASE_API_URL is missing');
  }

  const url = new URL('/movies', apiUrl);

  url.searchParams.set('page', String(params.page));
  url.searchParams.set('pageSize', String(params.pageSize));

  if (params.q) {
    url.searchParams.set('q', params.q);
  }

  if (params.genre) {
    url.searchParams.set('genre', params.genre);
  }

  const response = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Cinebase API failed: HTTP ${response.status}`);
  }

  const raw: unknown = await response.json();
  const result = MoviesPageResponseSchema.safeParse(raw);
  
  if (!result.success) {
    throw new Error(`Cinebase API failed: ${result.error.message}`);
  }

  return result.data;
}
