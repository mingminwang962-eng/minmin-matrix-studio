import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export function verifyReleaseState({ version, pkg, lock, release, manifest, gallery, provenance }) {
  assert.match(version, /^\d+\.\d+\.\d+(?:-[\w.]+)?$/);
  for (const value of [pkg.version, lock.version, lock.packages[''].version, release.version, manifest['.']]) {
    assert.equal(value, version, 'Release version drift');
  }
  assert.equal(release.distribution, 'web-only');
  assert.equal(release.backgrounds, gallery.length, 'Gallery count drift');
  assert.equal(provenance.count, gallery.length);
  assert.equal(provenance.assets.length, gallery.length);
  assert.equal(release.categories, new Set(gallery.map(item => item.category)).size);
  assert.equal(new Set(gallery.map(item => item.id)).size, gallery.length);
  return { version, backgrounds: gallery.length, categories: release.categories, distribution: release.distribution };
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const json = async path => JSON.parse(await readFile(resolve(root, path), 'utf8'));
  const result = verifyReleaseState({
    version: (await readFile(resolve(root, 'VERSION'), 'utf8')).trim(),
    pkg: await json('app/package.json'), lock: await json('app/package-lock.json'),
    release: await json('app/public/release.json'), manifest: await json('.release-please-manifest.json'),
    gallery: await json('app/src/generated-backgrounds.json'), provenance: await json('app/public/gallery-provenance.json'),
  });
  const index = process.argv.indexOf('--build-report');
  if (index !== -1) {
    const files = {};
    async function scan(directory) {
      for (const entry of await readdir(directory, { withFileTypes: true })) {
        const path = resolve(directory, entry.name);
        if (entry.isDirectory()) await scan(path);
        else if (entry.isFile()) files[relative(resolve(root, 'app/dist'), path).replaceAll('\\', '/')] = createHash('sha256').update(await readFile(path)).digest('hex');
      }
    }
    await scan(resolve(root, 'app/dist'));
    const target = resolve(process.argv[index + 1]);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, JSON.stringify({ ...result, commit: process.env.CHECKED_SHA || null, files }, null, 2) + '\n');
  }
  console.log(JSON.stringify(result));
}
