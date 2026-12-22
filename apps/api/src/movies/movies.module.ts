import { Module } from '@nestjs/common';
import { DatabaseModule } from '@/database/database.module.js';
import { MoviesController } from './movies.controller.js';
import { MoviesService } from './movies.service.js';
import { MoviesRepository } from './movies.repository.js'

@Module({
  imports: [DatabaseModule],
  controllers: [MoviesController],
  providers: [MoviesService, MoviesRepository]
})
export class MoviesModule {}
