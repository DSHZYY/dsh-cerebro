import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createI18n, DEFAULT_LOCALE } from '../shared/i18n/index.js';
function MemoryPanel({ i18n, memories }) {
    const [q, setQ] = useState('');
    const { t } = i18n;
    const shown = useMemo(() => memories.filter(m => m.status === 'committed' && (!q || m.content.includes(q))), [memories, q]);
    return (_jsxs("div", { className: "memory-page", style: { fontFamily: 'system-ui', fontSize: 14, padding: 12 }, children: [_jsx("h1", { style: { fontSize: 18, margin: '0 0 4px' }, children: t('page.title') }), _jsx("p", { style: { color: '#888', margin: '0 0 12px' }, children: t('page.subtitle') }), _jsx("input", { value: q, placeholder: t('page.searchPlaceholder'), onChange: e => setQ(e.target.value), style: { width: '100%', padding: 6, marginBottom: 12 } }), ['P0', 'P1', 'P2', 'P3'].map(lv => {
                const items = shown.filter(m => m.importance === lv);
                if (!items.length)
                    return null;
                return (_jsxs("section", { children: [_jsx("h4", { style: { margin: '10px 0 4px' }, children: t(`neocortex.level.${lv}`) }), _jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: items.map(m => _jsx("li", { children: m.content }, m.id)) })] }, lv));
            }), shown.length === 0 && _jsx("p", { style: { color: '#888' }, children: t('neocortex.empty') })] }));
}
export function mountClient(slotCtx) {
    const saved = slotCtx.store.get('i18n:locale') ?? DEFAULT_LOCALE;
    const i18n = createI18n(saved, async (l) => { await slotCtx.store.set('i18n:locale', l); });
    slotCtx.slots.inject('sidebar.footer', (el) => {
        createRoot(el).render(_jsx(MemoryPanel, { i18n: i18n, memories: slotCtx.store.list('memory:') }));
    });
}
//# sourceMappingURL=index.js.map