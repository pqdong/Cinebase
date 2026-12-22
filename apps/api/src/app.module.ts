import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from '@/app.controller.js';
import { AppService } from '@/app.service.js';
import { MoviesModule } from '@/movies/movies.module.js';
import { GenresModule } from '@/genres/genres.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MoviesModule,
    GenresModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
