import { defineTool } from '@deepseek-ai/dsh-tools';
import type { Context } from '@deepseek-ai/cordis';
import type { MemoryItem, Importance, MemoryType, SkillCard } from '../shared/types.js';
import type { Store } from '../shared/store.js';
import { gateMemory } from './gate.js';
import { importanceScore } from '../shared/rules.js';
import { runConsolidation, type ConsolidationDeps } from './consolidate.js';
import type { TimerManager } from './timerManager.js';

export interface ToolDeps {
  ctx: Context; store: Store; emit: (e: string, p: unknown) => void;
  timerManager: TimerManager; consolidationDeps: ConsolidationDeps;
}

export function registerAllTools(deps: ToolDeps): void {
  const { ctx, store, emit, timerManager, consolidationDeps } = deps;

  ctx.tools.register(defineTool({
    name: 'set_timer',
    description: '设置一个定时器，到点后通知。Set a timer that notifies on fire.',
    parameters: { duration_seconds: { type: 'integer', required: true, minimum: 1, maximum: 86400 }, label: { type: 'string', required: false } },
    async execute(args: Record<string, unknown>) {
      const rec = await timerManager.create(args.duration_seconds as number, (args.label as string) ?? '');
      return { timer_id: rec.id, fire_at: rec.fireAt, status: rec.status };
    },
  }));

  ctx.tools.register(defineTool({
    name: 'memory_propose',
    description: '提议一条记忆进入候选区，经过显著性闸门后才可提交。',
    parameters: {
      content: { type: 'string', required: true, minLength: 1, maxLength: 2000 },
      type: { type: 'string', required: true, enum: ['fact', 'constraint', 'preference', 'decision', 'task', 'other'] },
      importance: { type: 'string', required: true, enum: ['P0', 'P1', 'P2', 'P3'] },
      reason: { type: 'string', required: true, minLength: 1, maxLength: 500 },
    },
    async execute(args: Record<string, unknown>) {
      const item: MemoryItem = {
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        content: args.content as string, type: args.type as MemoryType,
        importance: args.importance as Importance, reason: args.reason as string,
        status: 'candidate', createdAt: new Date().toISOString(),
        score: importanceScore[args.importance as Importance],
      };
      const gate = await gateMemory(item, store);
      if (!gate.pass) return { accepted: false, reason: gate.reason };
      if (gate.needsReview) item.needsReview = true;
      await store.set(`memory:${item.id}`, item);
      return { accepted: true, candidate_id: item.id, needs_review: !!gate.needsReview };
    },
  }));

  ctx.tools.register(defineTool({
    name: 'memory_commit',
    description: '提交候选记忆到皮层长期记忆。',
    parameters: { candidate_id: { type: 'string', required: true, minLength: 1 } },
    async execute(args: Record<string, unknown>) {
      const ok = await store.update<MemoryItem>(`memory:${args.candidate_id}`, cur => {
        if (!cur || cur.status !== 'candidate') return null;
        return { ...cur, status: 'committed', needsReview: false };
      });
      return { committed: ok };
    },
  }));

  ctx.tools.register(defineTool({
    name: 'skill_upsert',
    description: '记录或更新 skill 卡片，版本号自动递增。',
    parameters: {
      name: { type: 'string', required: true, minLength: 1 },
      trigger: { type: 'string', required: true },
      steps: { type: 'array', required: false, items: { type: 'string' } },
      failure_cases: { type: 'array', required: false, items: { type: 'string' } },
    },
    async execute(args: Record<string, unknown>) {
      let version = 1;
      const ok = await store.update<SkillCard>(`skill:${args.name}`, cur => {
        version = cur?.version ? cur.version + 1 : 1;
        return { name: args.name as string, version, trigger: args.trigger as string, io: {}, steps: (args.steps as string[]) ?? [], failureCases: (args.failure_cases as string[]) ?? [], updatedAt: new Date().toISOString() };
      });
      return ok ? { ok: true, name: args.name, version } : { ok: false, reason: 'update rejected' };
    },
  }));

  ctx.tools.register(defineTool({
    name: 'consolidate_memory',
    description: '整理记忆并生成交接文档。',
    parameters: { session_id: { type: 'string', required: true, minLength: 1 } },
    async execute(args: Record<string, unknown>) { return runConsolidation(consolidationDeps, args.session_id as string, 'manual'); },
  }));

  ctx.on('cerebro:auto-consolidate', async (p: unknown) => {
    try { await runConsolidation(consolidationDeps, (p as { sessionId: string }).sessionId, 'auto_threshold'); }
    catch (e) { emit('handoff.error', { error: String(e) }); }
  });
}
