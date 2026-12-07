import type { HandoffV2, HandoffTrigger, MemoryItem, SkillCard, TimerRecord, MemoryMode } from '../shared/types.js';
import type { Store } from '../shared/store.js';
import type { I18n } from '../shared/i18n/index.js';
import { validateHandoff } from '../shared/schema.js';
import { buildRuleHandoff } from '../shared/rules.js';
import { acquireLock, releaseLock } from '../shared/utils.js';

export interface ConsolidationDeps {
  store: Store; emit: (e: string, p: unknown) => void;
  getRecentTurns: (sessionId: string) => Promise<{ ref: string; excerpts: string[] }>;
  mode: MemoryMode; threshold: number; cooldownMs?: number;
  installPath: string; dataPath: string; exportPath: string;
  platform: HandoffV2['pluginSnapshot']['platform']; i18n: I18n;
}

const DEFAULT_COOLDOWN = 5 * 60_000;
const LOCK_TTL = 60_000;

export async function runConsolidation(deps: ConsolidationDeps, sessionId: string, trigger: HandoffTrigger) {
  const lockKey = `lock:consolidate:${sessionId}`;
  if (!(await acquireLock(deps.store, lockKey, LOCK_TTL))) return { ok: false, reason: deps.i18n.t('error.consolidationInProgress') };

  try {
    if (trigger === 'auto_threshold') {
      const cooldownKey = `cooldown:auto:${sessionId}`;
      const last = deps.store.get<{ at: number }>(cooldownKey);
      if (last && Date.now() - last.at < (deps.cooldownMs ?? DEFAULT_COOLDOWN)) return { ok: false, reason: deps.i18n.t('error.cooldown') };
      await deps.store.set(cooldownKey, { at: Date.now() });
    }

    const turns = await deps.getRecentTurns(sessionId);
    const draft = buildRuleHandoff({
      sessionId, trigger, recentTurnsRef: turns.ref, keyExcerpts: turns.excerpts,
      memories: deps.store.list<MemoryItem>('memory:'), skills: deps.store.list<SkillCard>('skill:'),
      timers: deps.store.list<TimerRecord>('timer:'), mode: deps.mode, threshold: deps.threshold,
      now: new Date(), installPath: deps.installPath, dataPath: deps.dataPath,
      exportPath: deps.exportPath, platform: deps.platform,
    });

    const validated = validateHandoff(draft);
    const key = `handoff:${sessionId}:${Date.now()}`;
    if (!validated.ok) {
      await deps.store.set(key, { ...draft, insufficientData: true });
      deps.emit('handoff.created', { key, fallback: true, errors: validated.errors });
      return { ok: true, value: { ...draft, insufficientData: true }, fallback: true };
    }
    await deps.store.set(key, validated.value);
    deps.emit('handoff.created', { key, fallback: false });
    return { ok: true, value: validated.value };
  } finally { await releaseLock(deps.store, lockKey); }
}
