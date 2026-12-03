import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { deriveFacts, projectHome, synchronize } from '../sync-product-facts.mjs';

test('Added backgrounds and a new category change facts and only the homepage count', () => {
  const items = [{ id: 'other', description: 'Keep this copy' }, { id: 'matrix', description: '1张背景，保留原文。', detail: '新增600张的历史记录', images: [{ alt: '历史海报' }] }];
  const facts = deriveFacts('1.5.2', [{ id: 'one', category: 'office' }, { id: 'two', category: 'night' }]);
  const projected = projectHome(items, facts);
  assert.equal(facts.backgrounds, 2); assert.equal(facts.categories, 2);
  assert.deepEqual(projected[0], items[0]);
  assert.deepEqual(projected[1], { ...items[1], description: '2张背景，保留原文。' });
  assert.throws(() => deriveFacts('1.5.2', [{ id: 'one', category: 'office' }, { id: 'one', category: 'night' }]), /Duplicate/);
});

test('Stale projections fail check; generation is deterministic and preserves asset terms', async () => {
  const root = await mkdtemp(join(tmpdir(), 'matrix-facts-'));
  async function put(name, value) { const path = join(root, name); await mkdir(dirname(path), { recursive: true }); await writeFile(path, value); }
  try {
    await put('VERSION', '1.5.2\n');
    await put('app/src/generated-backgrounds.json', JSON.stringify([{ id: 'one', category: 'office' }]));
    await put('app/public/gallery-provenance.json', JSON.stringify({ count: 0, assets: [{ id: 'one', original_sha256: 'original-source' }] }));
    await put('website/gallery-provenance.json', '{}\n');
    await put('app/public/release.json', JSON.stringify({ version: '1.5.1', backgrounds: 0, categories: 0, distribution: 'web-only' }));
    await put('README.md', '当前图库：0 张\n- 0 张敏敏委托生成的背景（新增30张的历史说明）\n生成并逐张对应核验的 0 张底图\n');
    await put('references/usage.md', '图库只含敏敏委托 imagegen 生成的 0 张底图。\n');
    const terms = '本发行版仅包含 0 张背景。\n原许可及署名保持原样。\n';
    for (const name of ['ASSET-LICENSE.md', 'app/public/ASSET-LICENSE.md', 'website/ASSET-LICENSE.md']) await put(name, terms);
    await assert.rejects(synchronize(root), /stale/);
    await synchronize(root, { write: true }); await synchronize(root);
    const first = await readFile(join(root, 'app/public/product-facts.json'), 'utf8');
    await synchronize(root, { write: true });
    assert.equal(await readFile(join(root, 'app/public/product-facts.json'), 'utf8'), first);
    assert.equal(await readFile(join(root, 'ASSET-LICENSE.md'), 'utf8'), terms.replace('0 张', '1 张'));
    assert.equal(await readFile(join(root, 'README.md'), 'utf8'), '当前图库：1 张\n- 1 张敏敏委托生成的背景（新增30张的历史说明）\n生成并逐张对应核验的 1 张底图\n');
    assert.equal(await readFile(join(root, 'references/usage.md'), 'utf8'), '图库只含敏敏委托 imagegen 生成的 1 张底图。\n');
  } finally { await rm(root, { recursive: true, force: true }); }
});
