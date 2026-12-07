import type { HandoffV2, MemoryItem, SkillCard, TimerRecord } from './types.js';
import type { Store } from './store.js';

export function escMd(s: string): string {
  return s.replace(/([\\`*_{}\[\]()#+\-.!|>])/g, '\\$1');
}

export function jaccard(a: string, b: string): number {
  const sa = new Set(a.toLowerCase().split(/\s+/).filter(Boolean));
  const sb = new Set(b.toLowerCase().split(/\s+/).filter(Boolean));
  if (sa.size === 0 && sb.size === 0) return 1;
  let inter = 0;
  for (const x of sa) if (sb.has(x)) inter++;
  return inter / (sa.size + sb.size - inter);
}

export async function acquireLock(store: Store, key: string, ttlMs: number): Promise<boolean> {
  const now = Date.now();
  return store.update<{ expiresAt: number }>(key, (cur) => {
    if (cur && cur.expiresAt > now) return null;
    return { expiresAt: now + ttlMs };
  });
}

export async function releaseLock(store: Store, key: string): Promise<void> {
  await store.update<{ expiresAt: number }>(key, () => ({ expiresAt: 0 }));
}

export function toMarkdown(data: { handoffs: HandoffV2[]; memories: MemoryItem[]; skills: SkillCard[]; timers: TimerRecord[] }): string {
  const lines: string[] = ['# Cerebro 记忆日志', ''];
  lines.push('## 记忆');
  for (const m of data.memories) { lines.push(`- **[${m.importance}]** ${escMd(m.content)}`); lines.push(`  - type: ${m.type} | status: ${m.status} | reason: ${escMd(m.reason)}`); }
  lines.push(''); lines.push('## Skills');
  for (const s of data.skills) { lines.push(`- **${escMd(s.name)}** v${s.version} — ${escMd(s.trigger)}`); if (s.failureCases.length) lines.push(`  - failures: ${s.failureCases.map(escMd).join('; ')}`); }
  lines.push(''); lines.push('## 定时器');
  for (const t of data.timers) lines.push(`- ${t.id} [${t.status}] ${escMd(t.label)} @ ${t.fireAt}`);
  lines.push(''); lines.push('## 交接文档');
  for (const h of data.handoffs) {
    lines.push(`### ${h.createdAt} (${h.trigger})`); lines.push(`- session: ${h.sessionId}`); lines.push(`- recent: ${h.hippocampus.recentTurnsRef}`);
    for (const level of ['P0', 'P1', 'P2', 'P3'] as const) for (const m of h.neocortexByImportance[level]) lines.push(`- [${level}] ${escMd(m.content)}`);
  }
  return lines.join('\n');
}

export function toJsonl(data: { handoffs: HandoffV2[]; memories: MemoryItem[]; skills: SkillCard[]; timers: TimerRecord[] }): string {
  const rows: string[] = [];
  for (const m of data.memories) rows.push(JSON.stringify({ ...m, type: 'memory' }));
  for (const s of data.skills) rows.push(JSON.stringify({ ...s, type: 'skill' }));
  for (const t of data.timers) rows.push(JSON.stringify({ ...t, type: 'timer' }));
  for (const h of data.handoffs) rows.push(JSON.stringify({ ...h, type: 'handoff' }));
  return rows.join('\n');
}
