export const PATH_HINTS = {
    win32: { installPath: 'D:\\dsh-cerebro', dataPath: 'D:\\dsh-cerebro\\data', exportPath: 'D:\\dsh-cerebro\\logs' },
    darwin: { installPath: '/Users/you/dsh-cerebro', dataPath: '/Users/you/dsh-cerebro/data', exportPath: '/Users/you/dsh-cerebro/logs' },
    linux: { installPath: '/home/you/dsh-cerebro', dataPath: '/home/you/dsh-cerebro/data', exportPath: '/home/you/dsh-cerebro/logs' },
};
export function detectPlatform() {
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    if (/Win/i.test(ua))
        return 'win32';
    if (/Mac/i.test(ua))
        return 'darwin';
    return 'linux';
}
//# sourceMappingURL=paths.js.map