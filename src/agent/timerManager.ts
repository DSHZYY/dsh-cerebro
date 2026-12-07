import type { Context } from '@deepseek-ai/cordis';
import type { TimerRecord, TimerStatus } from '../shared/types.js';
import type { Store } from '../shared/store.js';

export interface TimerDeps { store: Store; emit: (e: string, p: unknown) => void; ctx: Context; }

export class TimerManager {
  private handles = new Map<string, ReturnType<typeof setTimeout>>();

  constructor(private readonly deps: TimerDeps) {
    deps.ctx.effect(() => () => {
      for (const h of this.handles.values()) clearTimeout(h);
      this.handles.clear();
    });
  }

  async init(): Promise<void> {
    for (const t of this.deps.store.list<TimerRecord>('timer:')) {
      if (t.status !== 'pending') continue;
      const remain = new Date(t.fireAt).getTime() - Date.now();
      if (remain <= 0) {
        if (await this.transition(t.id, 'pending', 'missed')) this.deps.emit('timer.missed', { ...t, status: 'missed' });
      } else this.schedule(t.id, remain);
    }
  }

  async create(durationSeconds: number, label: string): Promise<TimerRecord> {
    if (!Number.isInteger(durationSeconds) || durationSeconds < 1 || durationSeconds > 86400)
      throw new Error('duration_seconds must be an integer in [1, 86400]');
    const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const rec: TimerRecord = { id, label: label.slice(0, 200), durationSeconds, createdAt: new Date().toISOString(), fireAt: new Date(Date.now() + durationSeconds * 1000).toISOString(), status: 'pending', carriedOver: false };
    await this.deps.store.set(`timer:${id}`, rec);
    this.schedule(id, durationSeconds * 1000);
    return rec;
  }

  async cancel(id: string): Promise<boolean> {
    const ok = await this.transition(id, 'pending', 'cancelled');
    if (ok) {
      const h = this.handles.get(id); if (h) clearTimeout(h);
      this.handles.delete(id);
      const rec = this.deps.store.get<TimerRecord>(`timer:${id}`);
      if (rec) this.deps.emit('timer.cancelled', rec);
    }
    return ok;
  }

  private schedule(id: string, ms: number): void {
    this.handles.set(id, setTimeout(() => void this.fire(id), ms));
  }

  private async fire(id: string): Promise<void> {
    try {
      const rec = this.deps.store.get<TimerRecord>(`timer:${id}`);
      if (!rec) { this.deps.emit('timer.error', { id, error: 'record missing' }); return; }
      if (await this.transition(id, 'pending', 'fired')) {
        const updated = this.deps.store.get<TimerRecord>(`timer:${id}`) ?? rec;
        this.deps.emit('timer.fired', updated);
      }
    } catch (e) { this.deps.emit('timer.error', { id, error: String(e) }); }
    finally { this.handles.delete(id); }
  }

  private async transition(id: string, from: TimerStatus, to: TimerStatus): Promise<boolean> {
    return this.deps.store.update<TimerRecord>(`timer:${id}`, cur => {
      if (!cur || cur.status !== from) return null;
      return { ...cur, status: to };
    });
  }
}
