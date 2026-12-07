import type { RuntimePlatform } from '../shared/settings.js';
export interface ClientContext {
    store: {
        get<T>(k: string): T | undefined;
        set<T>(k: string, v: T): Promise<void>;
        list<T>(prefix: string): T[];
    };
    slots: {
        inject(name: string, fn: (el: HTMLElement) => void): void;
    };
    on: (e: string, f: (...a: unknown[]) => void) => void;
    platform: RuntimePlatform;
}
export declare function mountClient(slotCtx: ClientContext): void;
