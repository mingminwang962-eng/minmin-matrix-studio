import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const serialize = value => JSON.stringify(value, null, 2) + '\n';
export function deriveFacts(version, gallery) {
  assert.match(version, /^\d+\.\d+\.\d+(?:-[\w.]+)?$/);
  assert.equal(new Set(gallery.map(item => item.id)).size, gallery.length, 'Duplicate background IDs');
  const counts = new Map();
  for (const item of gallery) {
    assert.ok(item.id && item.category, 'Missing background ID/category');
    counts.set(item.category, (counts.get(item.category) || 0) + 1);
  }
  return {
    product: 'minmin-matrix-studio', version, backgrounds: gallery.length,
    categories: counts.size,
    category_counts: [...counts].map(([name, count]) => ({ name, count })),
    source_digest: createHash('sha256').update(JSON.stringify({ version, gallery })).digest('hex'),
  };
}

export function projectHome(items, facts) {
  assert.equal(items.filter(item => item.id === 'matrix').length, 1, 'Expected one matrix homepage record');
  return items.map(item => {
    if (item.id !== 'matrix') return item;
    assert.match(item.description, /^\d+\s*张背景/, 'Homepage wording changed; review the count mapping');
    return { ...item, description: item.description.replace(/^\d+(?=\s*张背景)/, String(facts.backgrounds)) };
  });
}

export async function readFacts(root) {
  const json = async name => JSON.parse(await readFile(resolve(root, name), 'utf8'));
  const version = (await readFile(resolve(root, 'VERSION'), 'utf8')).trim();
  const gallery = await json('app/src/generated-backgrounds.json');
  const provenanceText = await readFile(resolve(root, 'app/public/gallery-provenance.json'), 'utf8');
  const provenance = JSON.parse(provenanceText);
  assert.equal(provenance.assets.length, gallery.length, 'Missing generated-image provenance');
  assert.deepEqual(new Set(provenance.assets.map(item => item.id)), new Set(gallery.map(item => item.id)), 'Provenance IDs differ');
  return { facts: deriveFacts(version, gallery), provenance, provenanceText };
}

async function saveIfChanged(path, content) {
  let old = null;
  try { old = await readFile(path, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (old === content) return false;
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
  return true;
}

export async function synchronize(root, { write = false } = {}) {
  const { facts, provenance, provenanceText } = await readFacts(root);
  const provenanceOutput = serialize({ ...provenance, count: facts.backgrounds }).trimEnd() + (provenanceText.endsWith('\n') ? '\n' : '');
  const release = JSON.parse(await readFile(resolve(root, 'app/public/release.json'), 'utf8'));
  const readme = await readFile(resolve(root, 'README.md'), 'utf8');
  assert.match(readme, /当前图库：\d+ 张/, 'README gallery mapping changed');
  const projectedReadme = readme.replace(/(当前图库：)\d+( 张)/, `$1${facts.backgrounds}$2`)
    .replace(/(- )\d+( 张敏敏委托生成的背景)/, `$1${facts.backgrounds}$2`)
    .replace(/(生成并逐张对应核验的 )\d+( 张底图)/, `$1${facts.backgrounds}$2`);
  const usage = await readFile(resolve(root, 'references/usage.md'), 'utf8');
  assert.match(usage, /图库只含敏敏委托 imagegen 生成的 \d+ 张底图/, 'Usage gallery mapping changed');
  const outputs = new Map([
    ['app/public/release.json', serialize({ ...release, version: facts.version, backgrounds: facts.backgrounds, categories: facts.categories })],
    ['app/public/gallery-provenance.json', provenanceOutput],
    ['website/gallery-provenance.json', provenanceOutput],
    ['README.md', projectedReadme],
    ['references/usage.md', usage.replace(/(图库只含敏敏委托 imagegen 生成的 )\d+( 张底图)/, `$1${facts.backgrounds}$2`)],
  ]);
  for (const name of ['ASSET-LICENSE.md', 'app/public/ASSET-LICENSE.md', 'website/ASSET-LICENSE.md']) {
    const text = await readFile(resolve(root, name), 'utf8');
    assert.match(text, /本发行版仅包含 \d+ 张/, 'Asset declaration mapping changed');
    outputs.set(name, text.replace(/(本发行版仅包含 )\d+( 张)/, `$1${facts.backgrounds}$2`));
  }
  const stale = [];
  for (const [name, content] of outputs) {
    if (write) await saveIfChanged(resolve(root, name), content);
    else if (await readFile(resolve(root, name), 'utf8') !== content) stale.push(name);
  }
  assert.equal(stale.length, 0, `Generated metadata is stale: ${stale.join(', ')}`);
  if (write) await saveIfChanged(resolve(root, 'app/public/product-facts.json'), serialize(facts));
  return facts;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const args = process.argv.slice(2);
  const value = flag => args.includes(flag) ? args[args.indexOf(flag) + 1] : null;
  if (value('--home-input')) {
    assert.ok(value('--home-output'), 'Provide --home-output');
    const { facts } = await readFacts(root);
    const input = JSON.parse(await readFile(resolve(value('--home-input')), 'utf8'));
    await saveIfChanged(resolve(value('--home-output')), serialize(projectHome(input, facts)));
    console.log(JSON.stringify({ ...facts, home_output: resolve(value('--home-output')) }));
  } else console.log(JSON.stringify(await synchronize(root, { write: args.includes('--write') })));
}
