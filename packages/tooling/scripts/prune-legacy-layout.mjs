#!/usr/bin/env node
/**
 * Remove orphan package shells left after the unified `@twinfile/twinfile` merge.
 */
import { existsSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../../..')

for (const pkg of ['core', 'cli', 'bridge', 'simulator']) {
  const dir = join(repoRoot, 'packages', pkg)
  if (existsSync(dir)) {
    rmSync(dir, { recursive: true, force: true })
    console.log(`removed packages/${pkg}/`)
  }
}

console.log('prune-legacy-layout ok')
