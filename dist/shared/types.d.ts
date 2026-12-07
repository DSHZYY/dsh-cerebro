export type Importance = 'P0' | 'P1' | 'P2' | 'P3';
export type MemoryType = 'fact' | 'constraint' | 'preference' | 'decision' | 'task' | 'other';
export interface MemoryItem {
    id: string;
    content: string;
    type: MemoryType;
    importance: Importance;
    reason: string;
    status: 'candidate' | 'committed' | 'rejected' | 'merged';
    createdAt: string;
    score: number;
    needsReview?: boolean;
}
export interface SkillCard {
    name: string;
    version: number;
    trigger: string;
    io: Record<string, unknown>;
    steps: string[];
    failureCases: string[];
    updatedAt: string;
    deprecated?: boolean;
}
export type TimerStatus = 'pending' | 'fired' | 'cancelled' | 'missed';
export interface TimerRecord {
    id: string;
    label: string;
    durationSeconds: number;
    createdAt: string;
    fireAt: string;
    status: TimerStatus;
    carriedOver: boolean;
}
export type HandoffTrigger = 'manual' | 'auto_threshold' | 'auto_fallback';
export type MemoryMode = 'manual' | 'auto' | 'hybrid';
export interface PluginSnapshot {
    version: string;
    installPath: string;
    dataPath: string;
    exportPath: string;
    mode: MemoryMode;
    platform: 'win32' | 'darwin' | 'linux' | 'android';
}
export interface HandoffV2 {
    handoffVersion: '2.0';
    sessionId: string;
    trigger: HandoffTrigger;
    createdAt: string;
    prefrontal: {
        currentTask: string;
        openTools: string[];
        pendingQuestions: string[];
        nextSteps: string[];
    };
    hippocampus: {
        recentTurnsRef: string;
        keyExcerpts: string[];
    };
    neocortexByImportance: Record<Importance, MemoryItem[]>;
    proceduralSkills: Array<{
        name: string;
        version: number;
        trigger: string;
        recentFailures: string[];
    }>;
    amygdalaFlags: Array<{
        itemId: string;
        risk: 'low' | 'medium' | 'high';
        reason: string;
    }>;
    timers: Array<{
        id: string;
        label: string;
        fireAt: string;
        status: TimerStatus;
        carriedOver: boolean;
    }>;
    environment: {
        changedFiles: string[];
        externalRefs: string[];
    };
    errorsAudit: string[];
    insufficientData: boolean;
    pluginMeta: {
        name: 'dsh-cerebro';
        mode: MemoryMode;
        threshold: number;
    };
    pluginSnapshot: PluginSnapshot;
}
