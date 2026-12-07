import zhCN from './zh-CN.js';
import enUS from './en-US.js';

export type Locale = 'zh-CN' | 'en-US';
export const SUPPORTED_LOCALES: Locale[] = ['zh-CN', 'en-US'];
export const DEFAULT_LOCALE: Locale = 'zh-CN';

const dictionaries: Record<Locale, Record<string, string>> = { 'zh-CN': zhCN, 'en-US': enUS };
export type TranslateParams = Record<string, string | number>;
export interface I18n { locale: Locale; t: (key: string, params?: TranslateParams) => string; setLocale: (l: Locale) => Promise<void>; }

function interpolate(template: string, params?: TranslateParams): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => params[k] !== undefined ? String(params[k]) : `{${k}}`);
}

export function createI18n(initial: Locale, persist: (l: Locale) => Promise<void>): I18n {
  let current: Locale = SUPPORTED_LOCALES.includes(initial) ? initial : DEFAULT_LOCALE;
  const t = (key: string, params?: TranslateParams): string => {
    const raw = dictionaries[current]?.[key] ?? dictionaries[DEFAULT_LOCALE]?.[key] ?? key;
    return interpolate(raw, params);
  };
  return {
    get locale() { return current; },
    t,
    async setLocale(l) { if (SUPPORTED_LOCALES.includes(l)) { current = l; await persist(l); } },
  };
}
