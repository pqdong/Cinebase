const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export function getTmdbPosterUrl(posterPath: string | null): string | null {
  if (!posterPath) {
    return null;
  }

  if (!/^\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(posterPath)) {
    return null;
  }

  return `${TMDB_IMAGE_BASE_URL}${posterPath}`;
}
