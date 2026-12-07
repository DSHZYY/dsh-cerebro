import { indeterminate, clean } from 'electron-tray-indicator';
import type { Tray } from 'electron';

const spinMap = new Map<Tray, () => void>();

export function startLoading(tray: Tray): void {
  if (spinMap.has(tray)) return;
  spinMap.set(tray, indeterminate({ tray }));
}

export function stopLoading(tray: Tray, originalIcon: unknown): void {
  const stop = spinMap.get(tray);
  if (!stop) return;
  stop();
  spinMap.delete(tray);
  tray.setImage(originalIcon as never);
  if (spinMap.size === 0) clean();
}
