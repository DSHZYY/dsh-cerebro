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

function MemoryPanel({ i18n, memories }: { i18n: ReturnType<typeof createI18n>; memories: MemoryItem[] }) {
  const [q, setQ] = useState('');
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
      {(['P0', 'P1', 'P2', 'P3'] as const).map(lv => {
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
      {shown.length === 0 && <p style={{ color: '#888' }}>{t('neocortex.empty')}</p>}
    </div>
  );
}

export function mountClient(slotCtx: ClientContext): void {
  const saved = slotCtx.store.get<Locale>('i18n:locale') ?? DEFAULT_LOCALE;
  const i18n = createI18n(saved, async l => { await slotCtx.store.set('i18n:locale', l); });
  slotCtx.slots.inject('sidebar.footer', (el: HTMLElement) => {
    createRoot(el).render(<MemoryPanel i18n={i18n} memories={slotCtx.store.list<MemoryItem>('memory:')} />);
  });
}
