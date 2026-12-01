import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { describe, expect, it } from 'vitest';

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

const NODE_BUILTINS = new Set([
  'node:fs',
  'node:path',
  'node:url',
  'node:module',
  'fs',
  'path',
  'url',
]);

function packageExports(): Record<string, unknown> {
  return JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')).exports;
}

async function collectStaticImports(entryRel: string): Promise<void> {
  const visited = new Set<string>();
  const queue = [join(packageRoot, entryRel)];

  while (queue.length > 0) {
    const file = queue.pop()!;
    if (visited.has(file)) continue;
    visited.add(file);
    if (!file.endsWith('.ts') && !file.endsWith('.js')) continue;

    let source: string;
    try {
      source = readFileSync(file, 'utf8');
    } catch {
      continue;
    }

    for (const match of source.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
      const spec = match[1]!;
      if (NODE_BUILTINS.has(spec) || spec.startsWith('@local-hosting/') || spec.startsWith('@accord-')) {
        continue;
      }
      if (!spec.startsWith('.')) continue;
      const resolved = await import.meta.resolve(spec, pathToFileURL(file).href);
      queue.push(fileURLToPath(resolved));
    }
  }
}

describe('twinfile root browser surface', () => {
  it('maps . to core/browser + contract browsers under the browser export condition', () => {
    const root = packageExports()['.'] as Record<string, string>;
    const browser = readFileSync(join(packageRoot, 'scripts/bundle-dist.mjs'), 'utf8');
    expect(root.browser).toBe('./dist/browser.js');
    expect(browser).toMatch(/core\/browser\.js/);
  });

  it('maps ./bridge to dist/bridge/browser.js under the browser export condition', () => {
    const bridge = packageExports()['./bridge'] as Record<string, string>;
    expect(bridge.browser).toBe('./dist/bridge/browser.js');
    expect(bridge.import).toBe('./dist/bridge.js');
  });

  it('ships a built bridge browser barrel on dist', () => {
    const browser = readFileSync(join(packageRoot, 'dist/bridge/browser.js'), 'utf8');
    expect(browser).toMatch(/place-kit\.js/);
    expect(browser).not.toMatch(/node:(?:fs|path|url|module)/);
    expect(browser).not.toMatch(/resolve-bridge/);
  });

  it('does not pull node:fs / node:path / node:url through src/core/browser.ts', async () => {
    await collectStaticImports('src/core/browser.ts');
  });

  it('does not pull node built-ins through src/bridge/browser.ts', async () => {
    await collectStaticImports('src/bridge/browser.ts');
  });
});