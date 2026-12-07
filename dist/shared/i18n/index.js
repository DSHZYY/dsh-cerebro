import zhCN from './zh-CN.js';
import enUS from './en-US.js';
export const SUPPORTED_LOCALES = ['zh-CN', 'en-US'];
export const DEFAULT_LOCALE = 'zh-CN';
const dictionaries = { 'zh-CN': zhCN, 'en-US': enUS };
function interpolate(template, params) {
    if (!params)
        return template;
    return template.replace(/\{(\w+)\}/g, (_, k) => params[k] !== undefined ? String(params[k]) : `{${k}}`);
}
export function createI18n(initial, persist) {
    let current = SUPPORTED_LOCALES.includes(initial) ? initial : DEFAULT_LOCALE;
    const t = (key, params) => {
        const raw = dictionaries[current]?.[key] ?? dictionaries[DEFAULT_LOCALE]?.[key] ?? key;
        return interpolate(raw, params);
    };
    return {
        get locale() { return current; },
        t,
        async setLocale(l) { if (SUPPORTED_LOCALES.includes(l)) {
            current = l;
            await persist(l);
        } },
    };
}
//# sourceMappingURL=index.js.map