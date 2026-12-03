import assert from 'node:assert/strict';
import { test } from 'node:test';
import { verifyReleaseState } from '../verify-release-state.mjs';

function example() {
  return {
    version: '1.5.1', pkg: { version: '1.5.1' },
    lock: { version: '1.5.1', packages: { '': { version: '1.5.1' } } },
    release: { version: '1.5.1', distribution: 'web-only', backgrounds: 1, categories: 1 },
    manifest: { '.': '1.5.1' }, gallery: [{ id: 'one', category: 'office' }],
    provenance: { count: 1, assets: [{}] },
  };
}
test('Reject a lockfile whose root package missed the version update', () => {
  const data = example(); data.lock.packages[''].version = '1.5.0';
  assert.throws(() => verifyReleaseState(data), /Release version drift/);
});
test('Reject a stale gallery count and accept the consistent release', () => {
  const data = example(); assert.equal(verifyReleaseState(data).backgrounds, 1);
  data.release.backgrounds = 2;
  assert.throws(() => verifyReleaseState(data), /Gallery count drift/);
});
