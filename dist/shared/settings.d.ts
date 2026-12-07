export interface NotifySettings {
    showLoadingIndicator: boolean;
    notifyOnDone: boolean;
    soundFile: string;
    volume: number;
}
export declare const DEFAULT_NOTIFY_SETTINGS: NotifySettings;
export type RuntimePlatform = 'win32' | 'darwin' | 'linux' | 'android';
export declare function isDesktop(p: RuntimePlatform): boolean;
