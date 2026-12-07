/**
 Type declarations for the `@svgforge/svgforge/utils` subpath export.

 These helpers were exposed for compatibility with the historical
 `svg-sprite`/`svgforge` internal utility entry point. Prefer the main-entry
 exports (`writeFiles`, `isResvgAvailable`, `SpriteFile`) for new code.
*/
/* eslint-disable @typescript-eslint/no-restricted-types -- Error-first callback declarations mirror the runtime API, where a successful run passes null. */

export type ErrorFirstCallback = (error: Error | null, ...args: any[]) => void;

export declare function isFunction(value: unknown): boolean;
export declare function isObject(value: unknown): boolean;
export declare function isPlainObject(value: unknown): boolean;
export declare function isString(value: unknown): boolean;
export declare function trimStart(inputString: string, charsToTrim?: string): string;
export declare function zipObject(keys: string[], values: unknown[]): Record<string, unknown>;
export declare function escapeHtml(value: unknown): string;
export declare function deepMerge(destination: Record<string, any>, ...sources: unknown[]): Record<string, any>;
export declare function runWaterfall(tasks: Array<(cb: ErrorFirstCallback) => void>, done?: ErrorFirstCallback): Promise<unknown>;
export declare function runParallelLimit(tasks: Array<(cb: ErrorFirstCallback) => void>, limit: number, done?: ErrorFirstCallback): Promise<unknown[]>;

export declare function writeFiles(files: Record<string, unknown>): number;
// eslint-disable-next-line unicorn/consistent-boolean-name -- Async availability check, not a boolean property.
export declare function isResvgAvailable(): Promise<boolean>;
