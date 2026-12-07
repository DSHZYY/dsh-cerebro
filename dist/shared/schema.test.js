import { test } from 'node:test';
import assert from 'node:assert';
import { validateHandoff } from './schema.js';
test('pluginMeta 占比过大被拒', () => {
    const bad = { handoffVersion: '2.0', sessionId: 's', trigger: 'manual', createdAt: new Date().toISOString(), prefrontal: { currentTask: '', openTools: [], pendingQuestions: [], nextSteps: [] }, hippocampus: { recentTurnsRef: 'r', keyExcerpts: [] }, neocortexByImportance: { P0: [], P1: [], P2: [], P3: [] }, proceduralSkills: [], amygdalaFlags: [], timers: [], environment: { changedFiles: [], externalRefs: [] }, errorsAudit: [], insufficientData: false, pluginMeta: { name: 'dsh-cerebro', mode: 'manual', threshold: 0.5 }, pluginSnapshot: { version: '0.7.2', installPath: 'x'.repeat(500), dataPath: 'y'.repeat(500), exportPath: 'z'.repeat(500), mode: 'manual', platform: 'linux' } };
    const r = validateHandoff(bad);
    assert.equal(r.ok, false);
});
//# sourceMappingURL=schema.test.js.map