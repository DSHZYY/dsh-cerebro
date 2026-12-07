export declare class Store {
    private readonly filePath;
    private data;
    private writeQueue;
    constructor(filePath: string);
    init(): Promise<void>;
    get<T>(key: string): T | undefined;
    list<T>(prefix: string): T[];
    set<T>(key: string, value: T): Promise<void>;
    update<T>(key: string, fn: (cur: T | undefined) => T | null): Promise<boolean>;
    private persist;
}
