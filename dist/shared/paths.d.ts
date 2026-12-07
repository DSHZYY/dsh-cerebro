export type Platform = 'win32' | 'darwin' | 'linux';
export interface PathSettings {
    installPath: string;
    dataPath: string;
    exportPath: string;
}
export declare const PATH_HINTS: Record<Platform, PathSettings>;
export declare function detectPlatform(): Platform;
