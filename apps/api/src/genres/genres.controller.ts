import { Controller, Get } from '@nestjs/common';
import { GenresService } from '@/genres/genres.service.js';

@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  async findAll() {
    const genres = await this.genresService.findAll();

    return genres;
  }
}
