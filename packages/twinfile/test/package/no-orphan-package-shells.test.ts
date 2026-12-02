import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const monoRoot = join(dirname(fileURLToPath(import.meta.url)), '../../../..');

describe('orphan package shells', () => {
  it('does not keep packages/{core,cli,bridge,simulator}', () => {
    for (const pkg of ['core', 'cli', 'bridge', 'simulator']) {
      expect(existsSync(join(monoRoot, 'packages', pkg))).toBe(false);
    }
  });
});
