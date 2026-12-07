import type { HandoffV2, Importance, MemoryItem, SkillCard, TimerRecord, HandoffTrigger } from './types.js';
export declare const importanceScore: Record<Importance, number>;
export declare function buildRuleHandoff(args: {
    sessionId: string;
    trigger: HandoffTrigger;
    recentTurnsRef: string;
    keyExcerpts: string[];
    timers: TimerRecord[];
    skills: SkillCard[];
    memories: MemoryItem[];
    mode: HandoffV2['pluginMeta']['mode'];
    threshold: number;
    now: Date;
    installPath: string;
    dataPath: string;
    exportPath: string;
    platform: HandoffV2['pluginSnapshot']['platform'];
}): HandoffV2;
