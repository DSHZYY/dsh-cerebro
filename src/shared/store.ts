import { promises as fs } from 'node:fs';
import path from 'node:path';

export class Store {
  private data = new Map<string, unknown>();
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(private readonly filePath: string) {}

  async init(): Promise<void> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    try {
      const raw = await fs.readFile(this.filePath, 'utf8');
      const obj = JSON.parse(raw) as Record<string, unknown>;
      for (const [k, v] of Object.entries(obj)) this.data.set(k, v);
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e;
    }
  }

  get<T>(key: string): T | undefined { return this.data.get(key) as T | undefined; }

  list<T>(prefix: string): T[] {
    const out: T[] = [];
    for (const [k, v] of this.data) if (k.startsWith(prefix)) out.push(v as T);
    return out;
  }

  async set<T>(key: string, value: T): Promise<void> { await this.update(key, () => value); }

  async update<T>(key: string, fn: (cur: T | undefined) => T | null): Promise<boolean> {
    const run = this.writeQueue.then(async () => {
      const cur = this.data.get(key) as T | undefined;
      const next = fn(cur);
      if (next === null) return false;
      this.data.set(key, next);
      await this.persist();
      return true;
    });
    this.writeQueue = run.then(() => undefined, () => undefined);
    return run;
  }

  private async persist(): Promise<void> {
    const obj: Record<string, unknown> = {};
    for (const [k, v] of this.data) obj[k] = v;
    const tmp = `${this.filePath}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(obj, null, 2), 'utf8');
    await fs.rename(tmp, this.filePath);
  }
}
