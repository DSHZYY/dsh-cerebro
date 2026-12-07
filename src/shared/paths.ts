export type Platform = 'win32' | 'darwin' | 'linux';
export interface PathSettings { installPath: string; dataPath: string; exportPath: string; }

export const PATH_HINTS: Record<Platform, PathSettings> = {
  win32: { installPath: 'D:\\dsh-cerebro', dataPath: 'D:\\dsh-cerebro\\data', exportPath: 'D:\\dsh-cerebro\\logs' },
  darwin: { installPath: '/Users/you/dsh-cerebro', dataPath: '/Users/you/dsh-cerebro/data', exportPath: '/Users/you/dsh-cerebro/logs' },
  linux: { installPath: '/home/you/dsh-cerebro', dataPath: '/home/you/dsh-cerebro/data', exportPath: '/home/you/dsh-cerebro/logs' },
};

export function detectPlatform(): Platform {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (/Win/i.test(ua)) return 'win32';
  if (/Mac/i.test(ua)) return 'darwin';
  return 'linux';
}
