import type { MemoryItem } from '../shared/types.js';
import type { Store } from '../shared/store.js';
export interface GateResult {
    pass: boolean;
    reason?: string;
    needsReview?: boolean;
}
export declare function gateMemory(candidate: MemoryItem, store: Store): Promise<GateResult>;
