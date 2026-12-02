import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

describe('@twinfile/twinfile publish surface', () => {
  it('does not ship a bin (CLI is @twinfile/cli)', () => {
    const pkg = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')) as {
      bin?: unknown;
    };
    expect(pkg.bin).toBeUndefined();
  });
});