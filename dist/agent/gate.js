import { jaccard } from '../shared/utils.js';
export async function gateMemory(candidate, store) {
    if (!candidate.reason.trim())
        return { pass: false, reason: 'reason 不能为空' };
    const existing = store.list('memory:').filter(m => m.status === 'committed' || m.status === 'candidate');
    for (const e of existing) {
        if (e.id === candidate.id)
            continue;
        if (jaccard(candidate.content, e.content) > 0.9)
            return { pass: false, reason: `与已有记忆 ${e.id} 重复` };
    }
    if (candidate.importance === 'P0') {
        for (const e of existing) {
            if (e.importance === 'P0' && jaccard(candidate.content, e.content) > 0.6)
                return { pass: true, needsReview: true, reason: `与 P0 ${e.id} 高度相关，标记待确认` };
        }
    }
    return { pass: true };
}
//# sourceMappingURL=gate.js.map