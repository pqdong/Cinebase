export class TmdbHttpError extends Error {
  constructor(public readonly status: number) {
    super(`TMDB request failed with status ${status}`);
    this.name = 'TmdbHttpError';
  }
}

export class TmdbPayloadError extends Error {
  constructor() {
    super('Tmdb retruned an invalid movie payload');
    this.name = 'TmdbPayloadError';
  }
}
