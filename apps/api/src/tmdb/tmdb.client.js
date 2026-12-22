var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TmdbMovieDetailsSchema } from './schemas/tmdb-movie.schema.js';
import { TmdbHttpError, TmdbPayloadError } from './tmdb.error.js';
let TmdbClient = class TmdbClient {
    config;
    constructor(config) {
        this.config = config;
    }
    async getMovieDetails(tmdbId) {
        if (!Number.isSafeInteger(tmdbId) || tmdbId <= 0) {
            throw new Error('Invalid TMDB movie ID');
        }
        const token = this.config.get('TMDB_READ_ACCESS_TOKEN');
        if (!token) {
            throw new Error('TMDB_READ_ACCESS_TOKEN is missing');
        }
        const url = new URL(`https://api.themoviedb.org/3/movie/${tmdbId}`);
        url.searchParams.set('language', 'en-US');
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json'
            },
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) {
            throw new TmdbHttpError(response.status);
        }
        const raw = await response.json();
        const result = TmdbMovieDetailsSchema.safeParse(raw);
        if (!result.success) {
            throw new TmdbPayloadError();
        }
        return result.data;
    }
};
TmdbClient = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], TmdbClient);
export { TmdbClient };
//# sourceMappingURL=tmdb.client.js.map