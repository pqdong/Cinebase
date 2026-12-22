export function mapTmdbMovie(dto) {
    return {
        tmdbId: dto.id,
        title: dto.title,
        overview: dto.overview.trim() || null,
        releaseDate: dto.release_date === '' ? null : dto.release_date,
        posterPath: dto.poster_path,
        rating: dto.vote_average,
        adult: dto.adult,
        genres: dto.genres.map(genre => ({
            tmdbId: genre.id,
            name: genre.name,
        })),
    };
}
;
//# sourceMappingURL=tmdb-movie.mapper.js.map