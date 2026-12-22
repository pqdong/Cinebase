import { 
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { ListMoviesQuerySchema } from '@cinebase/api-contract';
import { MoviesService } from '@/movies/movies.service.js';
import { toMovieResponse } from '@/movies/mappers/movie-response-mapper.js';

@Controller('movies')
export class MoviesController {
  constructor(
    private readonly moviesService: MoviesService,
  ) {}

  @Get()
  async findPage(@Query() rawQuery: Record<string, unknown>) {
    const result = ListMoviesQuerySchema.safeParse(rawQuery);

    if (!result.success) {
      throw new BadRequestException({
        message: 'Invalid movie parameters',
        issues: result.error.issues.map(issue => ({
          path: issue.path,
          message: issue.message,
        })),
      });
    }

    const criteria = result.data;
    const movies = await this.moviesService.findPage(criteria);

    return {
      data: movies.map(toMovieResponse),
      page: criteria.page,
      pageSize: criteria.pageSize,
    };
  }

  @Get(':id')
  async findById(
    @Param('id', ParseIntPipe) id: number
  ) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new BadRequestException('Invalid movie ID');
    }

    const movie = await this.moviesService.findById(id);

    return movie;
  }
}
