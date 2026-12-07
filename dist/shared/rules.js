export const importanceScore = { P0: 4, P1: 3, P2: 2, P3: 1 };
export function buildRuleHandoff(args) {
    const cortex = { P0: [], P1: [], P2: [], P3: [] };
    for (const m of args.memories)
        if (m.status === 'committed')
            cortex[m.importance].push(m);
    const openTimers = args.timers.filter(t => t.status === 'pending');
    return {
        handoffVersion: '2.0', sessionId: args.sessionId, trigger: args.trigger,
        createdAt: args.now.toISOString(),
        prefrontal: { currentTask: '', openTools: [], pendingQuestions: [], nextSteps: [] },
        hippocampus: { recentTurnsRef: args.recentTurnsRef, keyExcerpts: args.keyExcerpts.slice(0, 20) },
        neocortexByImportance: cortex,
        proceduralSkills: args.skills.filter(s => !s.deprecated).map(s => ({ name: s.name, version: s.version, trigger: s.trigger, recentFailures: s.failureCases.slice(-3) })),
        amygdalaFlags: cortex.P0.map(m => ({ itemId: m.id, risk: 'high', reason: 'P0 核心记忆' })),
        timers: openTimers.map(t => ({ id: t.id, label: t.label, fireAt: t.fireAt, status: t.status, carriedOver: true })),
        environment: { changedFiles: [], externalRefs: [] }, errorsAudit: [], insufficientData: false,
        pluginMeta: { name: 'dsh-cerebro', mode: args.mode, threshold: args.threshold },
        pluginSnapshot: { version: '0.7.2', installPath: args.installPath, dataPath: args.dataPath, exportPath: args.exportPath, mode: args.mode, platform: args.platform },
    };
}
//# sourceMappingURL=rules.js.map