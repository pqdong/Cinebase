export class TmdbHttpError extends Error {
    status;
    constructor(status) {
        super(`TMDB request failed with status ${status}`);
        this.status = status;
        this.name = 'TmdbHttpError';
    }
}
export class TmdbPayloadError extends Error {
    constructor() {
        super('Tmdb retruned an invalid movie payload');
        this.name = 'TmdbPayloadError';
    }
}
//# sourceMappingURL=tmdb.error.js.map