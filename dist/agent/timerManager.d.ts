import type { Context } from '@deepseek-ai/cordis';
import type { TimerRecord } from '../shared/types.js';
import type { Store } from '../shared/store.js';
export interface TimerDeps {
    store: Store;
    emit: (e: string, p: unknown) => void;
    ctx: Context;
}
export declare class TimerManager {
    private readonly deps;
    private handles;
    constructor(deps: TimerDeps);
    init(): Promise<void>;
    create(durationSeconds: number, label: string): Promise<TimerRecord>;
    cancel(id: string): Promise<boolean>;
    private schedule;
    private fire;
    private transition;
}
