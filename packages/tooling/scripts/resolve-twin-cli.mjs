#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function resolveTwinCli(fromImportMetaUrl) {
  let dir = dirname(fileURLToPath(fromImportMetaUrl));
  for (let depth = 0; depth < 8; depth += 1) {
    const candidates = [
      join(dir, 'node_modules/@twinfile/cli/dist/twin.js'),
      join(dir, '../cli/dist/twin.js'),
      join(dir, '../../cli/dist/twin.js'),
    ];
    for (const candidate of candidates) {
      if (existsSync(candidate)) return resolve(candidate);
    }
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new Error(
    'twin CLI not found (expected @twinfile/cli dist/twin.js). Build twinfile/cli or yarn install @twinfile/cli.',
  );
}