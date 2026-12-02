import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

describe('core/index browser boundary', () => {
  it('does not re-export bridge or perform-bridge-import (node-surface owns those)', () => {
    const text = readFileSync(join(packageRoot, 'src/core/index.ts'), 'utf8');
    expect(text).not.toMatch(/perform-bridge-import/);
    expect(text).not.toMatch(/@twinfile\/twinfile\/bridge/);
  });

  it('ships node-surface on the node package root barrel', () => {
    const bundleDist = readFileSync(join(packageRoot, 'scripts/bundle-dist.mjs'), 'utf8');
    expect(bundleDist).toMatch(/core\/node-surface\.js/);
  });
});