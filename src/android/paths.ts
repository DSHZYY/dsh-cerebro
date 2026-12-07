export interface AndroidPaths { installDir: string; dataDir: string; exportDir: string; useManualPath: false; }

export function resolveAndroidPaths(hostDirs: { filesDir: string; externalFilesDir?: string }): AndroidPaths {
  return {
    installDir: hostDirs.filesDir,
    dataDir: `${hostDirs.filesDir}/cerebro-data`,
    exportDir: `${hostDirs.externalFilesDir ?? hostDirs.filesDir}/Download/dsh-cerebro`,
    useManualPath: false,
  };
}
