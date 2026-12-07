import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createI18n, DEFAULT_LOCALE, type Locale } from '../shared/i18n/index.js';
import type { MemoryItem } from '../shared/types.js';
import type { RuntimePlatform } from '../shared/settings.js';

export interface ClientContext {
  store: { get<T>(k: string): T | undefined; set<T>(k: string, v: T): Promise<void>; list<T>(prefix: string): T[] };
  slots: { inject(name: string, fn: (el: HTMLElement) => void): void };
  on: (e: string, f: (...a: unknown[]) => void) => void;
  platform: RuntimePlatform;
}

type Region = 'cortex' | 'hippocampus' | 'amygdala' | 'procedural'

function MemoryPanel({ i18n, memories, skills, risks, excerpts }: {
  i18n: ReturnType<typeof createI18n>; memories: MemoryItem[];
  skills: string[]; risks: string[]; excerpts: string[];
}) {
  const [q, setQ] = useState('');
  const [region, setRegion] = useState<Region>('cortex');
  const { t } = i18n;
  const shown = useMemo(
    () => memories.filter(m => m.status === 'committed' && (!q || m.content.includes(q))),
    [memories, q],
  );
  return (
    <div className="memory-page" style={{ fontFamily: 'system-ui', fontSize: 14, padding: 12 }}>
      <h1 style={{ fontSize: 18, margin: '0 0 4px' }}>{t('page.title')}</h1>
      <p style={{ color: '#888', margin: '0 0 12px' }}>{t('page.subtitle')}</p>
      <input
        value={q}
        placeholder={t('page.searchPlaceholder')}
        onChange={e => setQ(e.target.value)}
        style={{ width: '100%', padding: 6, marginBottom: 12 }}
      />
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
        {([['cortex', '皮层'], ['hippocampus', '海马体'], ['amygdala', '杏仁核'], ['procedural', '程序性']] as const).map(([k, label]) => (
          <button key={k} onClick={() => setRegion(k as Region)}
            style={{ padding: '4px 10px', borderRadius: 8, border: '1px solid #ccc',
              background: region === k ? '#2f6df6' : 'transparent', color: region === k ? '#fff' : 'inherit', cursor: 'pointer' }}>
            {label}
          </button>
        ))}
      </div>
      {region === 'hippocampus' && (<ul style={{ margin: 0, paddingLeft: 18 }}>{excerpts.length ? excerpts.map((t, i) => <li key={i}>{t}</li>) : <li>暂无</li>}</ul>)}
      {region === 'amygdala' && (<ul style={{ margin: 0, paddingLeft: 18 }}>{risks.length ? risks.map((t, i) => <li key={i}>{t}</li>) : <li>暂无</li>}</ul>)}
      {region === 'procedural' && (<ul style={{ margin: 0, paddingLeft: 18 }}>{skills.length ? skills.map((t, i) => <li key={i}>{t}</li>) : <li>暂无</li>}</ul>)}
      {region === 'cortex' && (['P0', 'P1', 'P2', 'P3'] as const).map(lv => {
        const items = shown.filter(m => m.importance === lv);
        if (!items.length) return null;
        return (
          <section key={lv}>
            <h4 style={{ margin: '10px 0 4px' }}>{t(`neocortex.level.${lv}`)}</h4>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {items.map(m => <li key={m.id}>{m.content}</li>)}
            </ul>
          </section>
        );
      })}
      {region === 'cortex' && shown.length === 0 && <p style={{ color: '#888' }}>{t('neocortex.empty')}</p>}
    </div>
  );
}

export function mountClient(slotCtx: ClientContext): void {
  const saved = slotCtx.store.get<Locale>('i18n:locale') ?? DEFAULT_LOCALE;
  const i18n = createI18n(saved, async l => { await slotCtx.store.set('i18n:locale', l); });
  slotCtx.slots.inject('sidebar.footer', (el: HTMLElement) => {
    const memories = slotCtx.store.list<MemoryItem>('memory:');
    createRoot(el).render(
      <MemoryPanel
        i18n={i18n}
        memories={memories}
        skills={slotCtx.store.list<{ name?: string }>('skill:').map(s => String(s.name || '')).filter(Boolean)}
        risks={memories.filter(m => m.importance === 'P0').map(m => m.content)}
        excerpts={[]}
      />,
    );
  });
}
