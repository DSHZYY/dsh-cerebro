import type { NotifySettings } from '../shared/settings.js';

export function notifyAndroid(title: string, body: string, settings: NotifySettings): void {
  if (!settings.notifyOnDone) return;
  const bridge = (globalThis as unknown as { __cerebroBridge?: { notify?: (t: string, b: string) => void } }).__cerebroBridge;
  if (bridge?.notify) { bridge.notify(title, body); return; }
  if (typeof Notification !== 'undefined') {
    if (Notification.permission === 'granted') new Notification(title, { body });
  }
}
