import type { Context } from '@deepseek-ai/cordis';
import { type RuntimePlatform } from './shared/settings.js';
export interface PluginConfig {
    dataPath: string;
    installPath: string;
    exportPath: string;
    mode: 'manual' | 'auto' | 'hybrid';
    threshold: number;
    platform?: RuntimePlatform;
    getRecentTurns: (sessionId: string) => Promise<{
        ref: string;
        excerpts: string[];
    }>;
}
export declare function apply(ctx: Context, config: PluginConfig): Promise<void>;
