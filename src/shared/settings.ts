export interface NotifySettings {
  showLoadingIndicator: boolean;
  notifyOnDone: boolean;
  soundFile: string;
  volume: number;
}

export const DEFAULT_NOTIFY_SETTINGS: NotifySettings = {
  showLoadingIndicator: false, notifyOnDone: false, soundFile: '', volume: 0.8,
};

export type RuntimePlatform = 'win32' | 'darwin' | 'linux' | 'android';
export function isDesktop(p: RuntimePlatform): boolean { return p !== 'android'; }
