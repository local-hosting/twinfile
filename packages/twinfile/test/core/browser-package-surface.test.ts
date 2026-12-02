import { existsSync, readFileSync } from 'node:fs';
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
  it('maps package root . to dist/browser.js under the browser export condition', () => {
    const root = packageExports()['.'] as Record<string, string>;
    expect(root.browser).toBe('./dist/browser.js');
    const bundleDist = readFileSync(join(packageRoot, 'scripts/bundle-dist.mjs'), 'utf8');
    expect(bundleDist).toMatch(/core\/browser\.js/);
    expect(bundleDist).toMatch(/character\/contract\/character\/browser\.js/);
    expect(bundleDist).toMatch(/story\/contract\/narrative\/browser\.js/);
    expect(bundleDist).toMatch(/context\/contract\/browser\.js/);
  });

  it('keeps ./bridge on the node barrel only (no browser export condition)', () => {
    const bridge = packageExports()['./bridge'] as Record<string, string>;
    expect(bridge.browser).toBeUndefined();
    expect(bridge.import).toBe('./dist/bridge.js');
  });

  it('ships a built bridge browser barrel on dist', () => {
    const browser = readFileSync(join(packageRoot, 'dist/bridge/browser.js'), 'utf8');
    expect(browser).toMatch(/place-kit\.js/);
    expect(browser).not.toMatch(/node:(?:fs|path|url|module)/);
    expect(browser).not.toMatch(/resolve-bridge/);
  });

  it('does not pull node built-ins through src/core/browser.ts when present', async () => {
    if (!existsSync(join(packageRoot, 'src/core/browser.ts'))) return;
    await collectStaticImports('src/core/browser.ts');
  });

  it('does not pull node built-ins through src/bridge/browser.ts', async () => {
    await collectStaticImports('src/bridge/browser.ts');
  });

  it('exports locker runtime story helpers from the narrative browser barrel', () => {
    const storyBrowser = readFileSync(
      join(packageRoot, 'dist/story/contract/narrative/browser.js'),
      'utf8',
    );
    expect(storyBrowser).toMatch(/touchpointSequenceFromStoryArc/);
    expect(storyBrowser).toMatch(/runStoryCharacterChat/);
    expect(storyBrowser).toMatch(/advanceStoryEpisode/);
    expect(storyBrowser).not.toMatch(/node:(?:fs|path|url|module)/);
  });
});