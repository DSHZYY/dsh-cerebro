export interface AndroidPaths {
    installDir: string;
    dataDir: string;
    exportDir: string;
    useManualPath: false;
}
export declare function resolveAndroidPaths(hostDirs: {
    filesDir: string;
    externalFilesDir?: string;
}): AndroidPaths;
