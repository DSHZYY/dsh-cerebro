export type Locale = 'zh-CN' | 'en-US';
export declare const SUPPORTED_LOCALES: Locale[];
export declare const DEFAULT_LOCALE: Locale;
export type TranslateParams = Record<string, string | number>;
export interface I18n {
    locale: Locale;
    t: (key: string, params?: TranslateParams) => string;
    setLocale: (l: Locale) => Promise<void>;
}
export declare function createI18n(initial: Locale, persist: (l: Locale) => Promise<void>): I18n;
