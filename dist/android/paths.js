export function resolveAndroidPaths(hostDirs) {
    return {
        installDir: hostDirs.filesDir,
        dataDir: `${hostDirs.filesDir}/cerebro-data`,
        exportDir: `${hostDirs.externalFilesDir ?? hostDirs.filesDir}/Download/dsh-cerebro`,
        useManualPath: false,
    };
}
//# sourceMappingURL=paths.js.map