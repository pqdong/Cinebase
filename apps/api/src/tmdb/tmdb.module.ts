import { Module } from '@nestjs/common';
import { TmdbClient } from './tmdb.client.js';

@Module({
  providers: [TmdbClient],
  exports: [TmdbClient],
})

export class TmdbModule {};
