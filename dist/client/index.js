import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createI18n, DEFAULT_LOCALE } from '../shared/i18n/index.js';
function MemoryPanel({ i18n, memories, skills, risks, excerpts }) {
    const [q, setQ] = useState('');
    const [region, setRegion] = useState('cortex');
    const { t } = i18n;
    const shown = useMemo(() => memories.filter(m => m.status === 'committed' && (!q || m.content.includes(q))), [memories, q]);
    return (_jsxs("div", { className: "memory-page", style: { fontFamily: 'system-ui', fontSize: 14, padding: 12 }, children: [_jsx("h1", { style: { fontSize: 18, margin: '0 0 4px' }, children: t('page.title') }), _jsx("p", { style: { color: '#888', margin: '0 0 12px' }, children: t('page.subtitle') }), _jsx("input", { value: q, placeholder: t('page.searchPlaceholder'), onChange: e => setQ(e.target.value), style: { width: '100%', padding: 6, marginBottom: 12 } }), _jsx("div", { style: { display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }, children: [['cortex', '皮层'], ['hippocampus', '海马体'], ['amygdala', '杏仁核'], ['procedural', '程序性']].map(([k, label]) => (_jsx("button", { onClick: () => setRegion(k), style: { padding: '4px 10px', borderRadius: 8, border: '1px solid #ccc',
                        background: region === k ? '#2f6df6' : 'transparent', color: region === k ? '#fff' : 'inherit', cursor: 'pointer' }, children: label }, k))) }), region === 'hippocampus' && (_jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: excerpts.length ? excerpts.map((t, i) => _jsx("li", { children: t }, i)) : _jsx("li", { children: "\u6682\u65E0" }) })), region === 'amygdala' && (_jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: risks.length ? risks.map((t, i) => _jsx("li", { children: t }, i)) : _jsx("li", { children: "\u6682\u65E0" }) })), region === 'procedural' && (_jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: skills.length ? skills.map((t, i) => _jsx("li", { children: t }, i)) : _jsx("li", { children: "\u6682\u65E0" }) })), region === 'cortex' && ['P0', 'P1', 'P2', 'P3'].map(lv => {
                const items = shown.filter(m => m.importance === lv);
                if (!items.length)
                    return null;
                return (_jsxs("section", { children: [_jsx("h4", { style: { margin: '10px 0 4px' }, children: t(`neocortex.level.${lv}`) }), _jsx("ul", { style: { margin: 0, paddingLeft: 18 }, children: items.map(m => _jsx("li", { children: m.content }, m.id)) })] }, lv));
            }), region === 'cortex' && shown.length === 0 && _jsx("p", { style: { color: '#888' }, children: t('neocortex.empty') })] }));
}
export function mountClient(slotCtx) {
    const saved = slotCtx.store.get('i18n:locale') ?? DEFAULT_LOCALE;
    const i18n = createI18n(saved, async (l) => { await slotCtx.store.set('i18n:locale', l); });
    slotCtx.slots.inject('sidebar.footer', (el) => {
        const memories = slotCtx.store.list('memory:');
        createRoot(el).render(_jsx(MemoryPanel, { i18n: i18n, memories: memories, skills: slotCtx.store.list('skill:').map(s => String(s.name || '')).filter(Boolean), risks: memories.filter(m => m.importance === 'P0').map(m => m.content), excerpts: [] }));
    });
}
//# sourceMappingURL=index.js.map