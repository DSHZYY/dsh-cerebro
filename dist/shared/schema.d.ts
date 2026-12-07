import { z } from 'zod';
import type { HandoffV2 } from './types.js';
export declare const HandoffSchema: z.ZodObject<{
    handoffVersion: z.ZodLiteral<"2.0">;
    sessionId: z.ZodString;
    trigger: z.ZodEnum<["manual", "auto_threshold", "auto_fallback"]>;
    createdAt: z.ZodString;
    prefrontal: z.ZodObject<{
        currentTask: z.ZodString;
        openTools: z.ZodArray<z.ZodString, "many">;
        pendingQuestions: z.ZodArray<z.ZodString, "many">;
        nextSteps: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        currentTask: string;
        openTools: string[];
        pendingQuestions: string[];
        nextSteps: string[];
    }, {
        currentTask: string;
        openTools: string[];
        pendingQuestions: string[];
        nextSteps: string[];
    }>;
    hippocampus: z.ZodObject<{
        recentTurnsRef: z.ZodString;
        keyExcerpts: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        recentTurnsRef: string;
        keyExcerpts: string[];
    }, {
        recentTurnsRef: string;
        keyExcerpts: string[];
    }>;
    neocortexByImportance: z.ZodObject<{
        P0: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            content: z.ZodString;
            type: z.ZodEnum<["fact", "constraint", "preference", "decision", "task", "other"]>;
            importance: z.ZodEnum<["P0", "P1", "P2", "P3"]>;
            reason: z.ZodString;
            status: z.ZodEnum<["candidate", "committed", "rejected", "merged"]>;
            createdAt: z.ZodString;
            score: z.ZodNumber;
            needsReview: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }>, "many">;
        P1: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            content: z.ZodString;
            type: z.ZodEnum<["fact", "constraint", "preference", "decision", "task", "other"]>;
            importance: z.ZodEnum<["P0", "P1", "P2", "P3"]>;
            reason: z.ZodString;
            status: z.ZodEnum<["candidate", "committed", "rejected", "merged"]>;
            createdAt: z.ZodString;
            score: z.ZodNumber;
            needsReview: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }>, "many">;
        P2: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            content: z.ZodString;
            type: z.ZodEnum<["fact", "constraint", "preference", "decision", "task", "other"]>;
            importance: z.ZodEnum<["P0", "P1", "P2", "P3"]>;
            reason: z.ZodString;
            status: z.ZodEnum<["candidate", "committed", "rejected", "merged"]>;
            createdAt: z.ZodString;
            score: z.ZodNumber;
            needsReview: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }>, "many">;
        P3: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            content: z.ZodString;
            type: z.ZodEnum<["fact", "constraint", "preference", "decision", "task", "other"]>;
            importance: z.ZodEnum<["P0", "P1", "P2", "P3"]>;
            reason: z.ZodString;
            status: z.ZodEnum<["candidate", "committed", "rejected", "merged"]>;
            createdAt: z.ZodString;
            score: z.ZodNumber;
            needsReview: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }, {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        P0: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P1: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P2: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P3: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
    }, {
        P0: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P1: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P2: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P3: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
    }>;
    proceduralSkills: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        version: z.ZodNumber;
        trigger: z.ZodString;
        recentFailures: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        version: number;
        trigger: string;
        name: string;
        recentFailures: string[];
    }, {
        version: number;
        trigger: string;
        name: string;
        recentFailures: string[];
    }>, "many">;
    amygdalaFlags: z.ZodArray<z.ZodObject<{
        itemId: z.ZodString;
        risk: z.ZodEnum<["low", "medium", "high"]>;
        reason: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        reason: string;
        itemId: string;
        risk: "low" | "medium" | "high";
    }, {
        reason: string;
        itemId: string;
        risk: "low" | "medium" | "high";
    }>, "many">;
    timers: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        fireAt: z.ZodString;
        status: z.ZodEnum<["pending", "fired", "cancelled", "missed"]>;
        carriedOver: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        status: "pending" | "fired" | "cancelled" | "missed";
        id: string;
        label: string;
        fireAt: string;
        carriedOver: boolean;
    }, {
        status: "pending" | "fired" | "cancelled" | "missed";
        id: string;
        label: string;
        fireAt: string;
        carriedOver: boolean;
    }>, "many">;
    environment: z.ZodObject<{
        changedFiles: z.ZodArray<z.ZodString, "many">;
        externalRefs: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        changedFiles: string[];
        externalRefs: string[];
    }, {
        changedFiles: string[];
        externalRefs: string[];
    }>;
    errorsAudit: z.ZodArray<z.ZodString, "many">;
    insufficientData: z.ZodBoolean;
    pluginMeta: z.ZodObject<{
        name: z.ZodLiteral<"dsh-cerebro">;
        mode: z.ZodEnum<["manual", "auto", "hybrid"]>;
        threshold: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        mode: "manual" | "auto" | "hybrid";
        name: "dsh-cerebro";
        threshold: number;
    }, {
        mode: "manual" | "auto" | "hybrid";
        name: "dsh-cerebro";
        threshold: number;
    }>;
    pluginSnapshot: z.ZodObject<{
        version: z.ZodString;
        installPath: z.ZodString;
        dataPath: z.ZodString;
        exportPath: z.ZodString;
        mode: z.ZodEnum<["manual", "auto", "hybrid"]>;
        platform: z.ZodEnum<["win32", "darwin", "linux", "android"]>;
    }, "strip", z.ZodTypeAny, {
        mode: "manual" | "auto" | "hybrid";
        platform: "win32" | "darwin" | "linux" | "android";
        version: string;
        installPath: string;
        dataPath: string;
        exportPath: string;
    }, {
        mode: "manual" | "auto" | "hybrid";
        platform: "win32" | "darwin" | "linux" | "android";
        version: string;
        installPath: string;
        dataPath: string;
        exportPath: string;
    }>;
}, "strip", z.ZodTypeAny, {
    pluginMeta: {
        mode: "manual" | "auto" | "hybrid";
        name: "dsh-cerebro";
        threshold: number;
    };
    pluginSnapshot: {
        mode: "manual" | "auto" | "hybrid";
        platform: "win32" | "darwin" | "linux" | "android";
        version: string;
        installPath: string;
        dataPath: string;
        exportPath: string;
    };
    neocortexByImportance: {
        P0: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P1: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P2: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P3: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
    };
    createdAt: string;
    handoffVersion: "2.0";
    sessionId: string;
    trigger: "manual" | "auto_threshold" | "auto_fallback";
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
    proceduralSkills: {
        version: number;
        trigger: string;
        name: string;
        recentFailures: string[];
    }[];
    amygdalaFlags: {
        reason: string;
        itemId: string;
        risk: "low" | "medium" | "high";
    }[];
    timers: {
        status: "pending" | "fired" | "cancelled" | "missed";
        id: string;
        label: string;
        fireAt: string;
        carriedOver: boolean;
    }[];
    environment: {
        changedFiles: string[];
        externalRefs: string[];
    };
    errorsAudit: string[];
    insufficientData: boolean;
}, {
    pluginMeta: {
        mode: "manual" | "auto" | "hybrid";
        name: "dsh-cerebro";
        threshold: number;
    };
    pluginSnapshot: {
        mode: "manual" | "auto" | "hybrid";
        platform: "win32" | "darwin" | "linux" | "android";
        version: string;
        installPath: string;
        dataPath: string;
        exportPath: string;
    };
    neocortexByImportance: {
        P0: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P1: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P2: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
        P3: {
            status: "candidate" | "committed" | "rejected" | "merged";
            reason: string;
            id: string;
            content: string;
            type: "fact" | "constraint" | "preference" | "decision" | "task" | "other";
            importance: "P0" | "P1" | "P2" | "P3";
            createdAt: string;
            score: number;
            needsReview?: boolean | undefined;
        }[];
    };
    createdAt: string;
    handoffVersion: "2.0";
    sessionId: string;
    trigger: "manual" | "auto_threshold" | "auto_fallback";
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
    proceduralSkills: {
        version: number;
        trigger: string;
        name: string;
        recentFailures: string[];
    }[];
    amygdalaFlags: {
        reason: string;
        itemId: string;
        risk: "low" | "medium" | "high";
    }[];
    timers: {
        status: "pending" | "fired" | "cancelled" | "missed";
        id: string;
        label: string;
        fireAt: string;
        carriedOver: boolean;
    }[];
    environment: {
        changedFiles: string[];
        externalRefs: string[];
    };
    errorsAudit: string[];
    insufficientData: boolean;
}>;
export type ValidationResult = {
    ok: true;
    value: HandoffV2;
} | {
    ok: false;
    errors: string[];
};
export declare function validateHandoff(input: unknown): ValidationResult;
