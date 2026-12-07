import { z } from 'zod';
import type { HandoffV2 } from './types.js';

const MemoryItemSchema = z.object({
  id: z.string(), content: z.string().min(1).max(2000),
  type: z.enum(['fact', 'constraint', 'preference', 'decision', 'task', 'other']),
  importance: z.enum(['P0', 'P1', 'P2', 'P3']), reason: z.string().min(1).max(500),
  status: z.enum(['candidate', 'committed', 'rejected', 'merged']),
  createdAt: z.string().datetime(), score: z.number(), needsReview: z.boolean().optional(),
});

const PluginSnapshotSchema = z.object({
  version: z.string(), installPath: z.string(), dataPath: z.string(), exportPath: z.string(),
  mode: z.enum(['manual', 'auto', 'hybrid']),
  platform: z.enum(['win32', 'darwin', 'linux', 'android']),
});

export const HandoffSchema = z.object({
  handoffVersion: z.literal('2.0'), sessionId: z.string().min(1),
  trigger: z.enum(['manual', 'auto_threshold', 'auto_fallback']), createdAt: z.string().datetime(),
  prefrontal: z.object({
    currentTask: z.string(), openTools: z.array(z.string()),
    pendingQuestions: z.array(z.string()), nextSteps: z.array(z.string()),
  }),
  hippocampus: z.object({ recentTurnsRef: z.string().min(1), keyExcerpts: z.array(z.string()).max(20) }),
  neocortexByImportance: z.object({ P0: z.array(MemoryItemSchema), P1: z.array(MemoryItemSchema), P2: z.array(MemoryItemSchema), P3: z.array(MemoryItemSchema) }),
  proceduralSkills: z.array(z.object({ name: z.string(), version: z.number().int().positive(), trigger: z.string(), recentFailures: z.array(z.string()) })),
  amygdalaFlags: z.array(z.object({ itemId: z.string(), risk: z.enum(['low', 'medium', 'high']), reason: z.string() })),
  timers: z.array(z.object({ id: z.string(), label: z.string(), fireAt: z.string().datetime(), status: z.enum(['pending', 'fired', 'cancelled', 'missed']), carriedOver: z.boolean() })),
  environment: z.object({ changedFiles: z.array(z.string()), externalRefs: z.array(z.string()) }),
  errorsAudit: z.array(z.string()), insufficientData: z.boolean(),
  pluginMeta: z.object({ name: z.literal('dsh-cerebro'), mode: z.enum(['manual', 'auto', 'hybrid']), threshold: z.number().min(0).max(1) }),
  pluginSnapshot: PluginSnapshotSchema,
});

export type ValidationResult = { ok: true; value: HandoffV2 } | { ok: false; errors: string[] };

export function validateHandoff(input: unknown): ValidationResult {
  const parsed = HandoffSchema.safeParse(input);
  if (!parsed.success) return { ok: false, errors: parsed.error.issues.map(i => `${i.path.join('.')}: ${i.message}`) };

  const h = parsed.data as HandoffV2;
  const totalLen = JSON.stringify(h).length;
  const metaLen = JSON.stringify(h.pluginMeta).length + JSON.stringify(h.pluginSnapshot).length;
  if (totalLen > 0 && metaLen / totalLen > 0.15) return { ok: false, errors: ['pluginMeta + pluginSnapshot 占比超过全文 15%'] };

  const hasCore =
    h.neocortexByImportance.P0.length + h.neocortexByImportance.P1.length +
    h.neocortexByImportance.P2.length + h.neocortexByImportance.P3.length > 0 ||
    h.proceduralSkills.length > 0 || h.prefrontal.openTools.length > 0 ||
    h.prefrontal.currentTask.length > 0 || h.prefrontal.pendingQuestions.length > 0;
  if (!hasCore) h.insufficientData = true;

  return { ok: true, value: h };
}
