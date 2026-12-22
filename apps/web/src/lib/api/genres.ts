import 'server-only';

import { GenresResponse, GenresResponseSchema } from '@cinebase/api-contract';

export async function getGenres() {
  const apiUrl = process.env.CINEBASE_API_URL;

  if (!apiUrl) {
    throw new Error('CINEBASE_API_URL is missing');
  }

  const url = new URL('/genres', apiUrl);

  const response = await fetch(url, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Cinebase API failed: HTTP ${response.status}`);
  }

  const raw: unknown = await response.json();
  const result = GenresResponseSchema.safeParse(raw);

  if (!result.success) {
    throw new Error(`Cinebase API failed: ${result.error.message}`);
  }

  return result.data;
}
