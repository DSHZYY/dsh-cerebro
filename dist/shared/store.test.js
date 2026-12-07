import { test } from 'node:test';
import assert from 'node:assert';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Store } from './store.js';
test('store set/get/list 与持久化', async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'cerebro-'));
    const file = path.join(dir, 'db.json');
    const s = new Store(file);
    await s.init();
    await s.set('memory:a', { id: 'a', content: 'hello' });
    assert.equal(s.get('memory:a')?.id, 'a');
    assert.equal(s.list('memory:').length, 1);
    const s2 = new Store(file);
    await s2.init();
    assert.equal(s2.list('memory:').length, 1);
});
//# sourceMappingURL=store.test.js.map