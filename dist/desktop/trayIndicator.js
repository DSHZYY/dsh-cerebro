import { indeterminate, clean } from 'electron-tray-indicator';
const spinMap = new Map();
export function startLoading(tray) {
    if (spinMap.has(tray))
        return;
    spinMap.set(tray, indeterminate({ tray }));
}
export function stopLoading(tray, originalIcon) {
    const stop = spinMap.get(tray);
    if (!stop)
        return;
    stop();
    spinMap.delete(tray);
    tray.setImage(originalIcon);
    if (spinMap.size === 0)
        clean();
}
//# sourceMappingURL=trayIndicator.js.map