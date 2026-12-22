import { Injectable, NotFoundException } from '@nestjs/common';
import { MoviesRepository } from '@/movies/movies.repository.js';

import type { Movie, MovieSearchCriteria } from '@/movies/domain/movie.js';

@Injectable()
export class MoviesService {
  constructor(private readonly moviesRepository: MoviesRepository) {}

  async findById(id: number): Promise<Movie> {
    const movie = await this.moviesRepository.findById(id);

    if (!movie) {
      throw new NotFoundException(`Movie ${id} not found`);
    }

    return movie;
  }

  async findPage(criteria: MovieSearchCriteria): Promise<Movie[]> {
    return this.moviesRepository.findPage(criteria);
  }
}
