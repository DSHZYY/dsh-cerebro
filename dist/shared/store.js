import { promises as fs } from 'node:fs';
import path from 'node:path';
export class Store {
    filePath;
    data = new Map();
    writeQueue = Promise.resolve();
    constructor(filePath) {
        this.filePath = filePath;
    }
    async init() {
        await fs.mkdir(path.dirname(this.filePath), { recursive: true });
        try {
            const raw = await fs.readFile(this.filePath, 'utf8');
            const obj = JSON.parse(raw);
            for (const [k, v] of Object.entries(obj))
                this.data.set(k, v);
        }
        catch (e) {
            if (e.code !== 'ENOENT')
                throw e;
        }
    }
    get(key) { return this.data.get(key); }
    list(prefix) {
        const out = [];
        for (const [k, v] of this.data)
            if (k.startsWith(prefix))
                out.push(v);
        return out;
    }
    async set(key, value) { await this.update(key, () => value); }
    async update(key, fn) {
        const run = this.writeQueue.then(async () => {
            const cur = this.data.get(key);
            const next = fn(cur);
            if (next === null)
                return false;
            this.data.set(key, next);
            await this.persist();
            return true;
        });
        this.writeQueue = run.then(() => undefined, () => undefined);
        return run;
    }
    async persist() {
        const obj = {};
        for (const [k, v] of this.data)
            obj[k] = v;
        const tmp = `${this.filePath}.tmp`;
        await fs.writeFile(tmp, JSON.stringify(obj, null, 2), 'utf8');
        await fs.rename(tmp, this.filePath);
    }
}
//# sourceMappingURL=store.js.map