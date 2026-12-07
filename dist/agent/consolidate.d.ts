import type { HandoffV2, HandoffTrigger, MemoryItem, MemoryMode } from '../shared/types.js';
import type { Store } from '../shared/store.js';
import type { I18n } from '../shared/i18n/index.js';
export interface ConsolidationDeps {
    store: Store;
    emit: (e: string, p: unknown) => void;
    getRecentTurns: (sessionId: string) => Promise<{
        ref: string;
        excerpts: string[];
    }>;
    mode: MemoryMode;
    threshold: number;
    cooldownMs?: number;
    installPath: string;
    dataPath: string;
    exportPath: string;
    platform: HandoffV2['pluginSnapshot']['platform'];
    i18n: I18n;
}
export declare function runConsolidation(deps: ConsolidationDeps, sessionId: string, trigger: HandoffTrigger): Promise<{
    ok: boolean;
    reason: string;
    value?: undefined;
    fallback?: undefined;
} | {
    ok: boolean;
    value: {
        insufficientData: boolean;
        handoffVersion: "2.0";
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
        neocortexByImportance: Record<import("../shared/types.js").Importance, MemoryItem[]>;
        proceduralSkills: Array<{
            name: string;
            version: number;
            trigger: string;
            recentFailures: string[];
        }>;
        amygdalaFlags: Array<{
            itemId: string;
            risk: "low" | "medium" | "high";
            reason: string;
        }>;
        timers: Array<{
            id: string;
            label: string;
            fireAt: string;
            status: import("../shared/types.js").TimerStatus;
            carriedOver: boolean;
        }>;
        environment: {
            changedFiles: string[];
            externalRefs: string[];
        };
        errorsAudit: string[];
        pluginMeta: {
            name: "dsh-cerebro";
            mode: MemoryMode;
            threshold: number;
        };
        pluginSnapshot: import("../shared/types.js").PluginSnapshot;
    };
    fallback: boolean;
    reason?: undefined;
} | {
    ok: boolean;
    value: HandoffV2;
    reason?: undefined;
    fallback?: undefined;
}>;
