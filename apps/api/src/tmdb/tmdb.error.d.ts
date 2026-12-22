export declare class TmdbHttpError extends Error {
    readonly status: number;
    constructor(status: number);
}
export declare class TmdbPayloadError extends Error {
    constructor();
}
