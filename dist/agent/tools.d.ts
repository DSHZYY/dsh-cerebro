import type { Context } from '@deepseek-ai/cordis';
import type { Store } from '../shared/store.js';
import { type ConsolidationDeps } from './consolidate.js';
import type { TimerManager } from './timerManager.js';
export interface ToolDeps {
    ctx: Context;
    store: Store;
    emit: (e: string, p: unknown) => void;
    timerManager: TimerManager;
    consolidationDeps: ConsolidationDeps;
}
export declare function registerAllTools(deps: ToolDeps): void;
