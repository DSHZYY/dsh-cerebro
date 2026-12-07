import type { NotifySettings, RuntimePlatform } from './settings.js';
export interface NotifyDeps {
    platform: RuntimePlatform;
    settings: NotifySettings;
    desktop?: {
        notify: (title: string, body: string, s: NotifySettings) => void;
        startLoading: () => void;
        stopLoading: () => void;
    };
    android?: {
        notify: (title: string, body: string, s: NotifySettings) => void;
    };
}
export declare function createNotifier(deps: NotifyDeps): {
    onTaskStart(): void;
    onTaskEnd(title: string, body: string): void;
    onTaskCancel(): void;
};
