import type { HandoffV2, MemoryItem, SkillCard, TimerRecord } from './types.js';
import type { Store } from './store.js';
export declare function escMd(s: string): string;
export declare function jaccard(a: string, b: string): number;
export declare function acquireLock(store: Store, key: string, ttlMs: number): Promise<boolean>;
export declare function releaseLock(store: Store, key: string): Promise<void>;
export declare function toMarkdown(data: {
    handoffs: HandoffV2[];
    memories: MemoryItem[];
    skills: SkillCard[];
    timers: TimerRecord[];
}): string;
export declare function toJsonl(data: {
    handoffs: HandoffV2[];
    memories: MemoryItem[];
    skills: SkillCard[];
    timers: TimerRecord[];
}): string;
