import { Injectable } from '@nestjs/common';
import { GenresRepository } from '@/genres/genres.repository.js';

@Injectable()
export class GenresService {
  constructor(private readonly genresRepository: GenresRepository) {}

  async findAll() {
    return this.genresRepository.findAll();
  }
}
