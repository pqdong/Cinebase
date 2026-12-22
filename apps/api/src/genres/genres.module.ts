import { Module } from '@nestjs/common';
import { DatabaseModule } from '@/database/database.module.js';
import { GenresController } from '@/genres/genres.controller.js';
import { GenresService } from '@/genres/genres.service.js';
import { GenresRepository } from '@/genres/genres.repository.js';

@Module({
  imports: [DatabaseModule],
  controllers: [GenresController],
  providers: [GenresService, GenresRepository],
})
export class GenresModule {};
