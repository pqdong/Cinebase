export type Movie = Readonly<{
  id: number;
  tmdbId: number;
  title: string;
  rating: number | null;
  releaseDate: string | null;
  posterPath: string | null;
}>;

export type MovieSearchCriteria = Readonly<{
  page: number;
  pageSize: number;
  q?: string;
  genre?: string;
  minRating?: number;
}>;
