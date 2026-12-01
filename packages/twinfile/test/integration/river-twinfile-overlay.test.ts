import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import { buildTwinfile } from '@twinfile/twinfile/place';
import { loadTwinfile, resolveAuditExamplesRoot, sceneAddress } from '@twinfile/twinfile';

function resolveRiverPackRoot(): string | undefined {
  const fromEnv = process.env.TF_RIVER_TWINFILE_ROOT?.trim();
  if (fromEnv && existsSync(fromEnv)) return resolve(fromEnv);
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../');
  const sibling = resolve(repoRoot, '..', 'river-twinfile');
  if (existsSync(sibling)) return sibling;
  return undefined;
}

const riverRoot = resolveRiverPackRoot();
const describeRiver = riverRoot ? describe : describe.skip;

describeRiver('river-twinfile overlay pack (layout, no twin.local.yaml)', () => {
  it('resolves audit examples root from Tennessee River place unit', () => {
    const placeRoot = join(riverRoot!, 'place', 'tennessee-river');
    expect(resolveAuditExamplesRoot(placeRoot)).toBe(riverRoot);
  });

  it('loadTwinfile accepts place with monorepo base-linear from', () => {
    const placeRoot = join(riverRoot!, 'place', 'tennessee-river');
    const loaded = loadTwinfile(placeRoot);
    expect(loaded.ok, loaded.ok ? '' : JSON.stringify(loaded.errors)).toBe(true);
  });

  it('buildTwinfile composes confluence-round scene', async () => {
    const storyDir = join(riverRoot!, 'story', 'tennessee-river-operations');
    const address = sceneAddress(storyDir, 'confluence-round');
    expect(resolveAuditExamplesRoot(address)).toBe(riverRoot);

    const built = await buildTwinfile(address, { writeLock: false });
    expect(built.ok, built.ok ? '' : JSON.stringify(built.errors)).toBe(true);
    if (built.ok) {
      expect(built.value.meta?.id).toBe('confluence-round');
    }
  });
});