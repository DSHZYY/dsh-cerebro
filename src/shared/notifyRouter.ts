import type { NotifySettings, RuntimePlatform } from './settings.js';
import { isDesktop } from './settings.js';

export interface NotifyDeps {
  platform: RuntimePlatform;
  settings: NotifySettings;
  desktop?: { notify: (title: string, body: string, s: NotifySettings) => void; startLoading: () => void; stopLoading: () => void };
  android?: { notify: (title: string, body: string, s: NotifySettings) => void };
}

export function createNotifier(deps: NotifyDeps) {
  const desktop = isDesktop(deps.platform);
  return {
    onTaskStart(): void { if (deps.settings.showLoadingIndicator && desktop) deps.desktop?.startLoading(); },
    onTaskEnd(title: string, body: string): void {
      if (desktop) { deps.desktop?.stopLoading(); deps.desktop?.notify(title, body, deps.settings); }
      else deps.android?.notify(title, body, deps.settings);
    },
    onTaskCancel(): void { if (desktop) deps.desktop?.stopLoading(); },
  };
}
