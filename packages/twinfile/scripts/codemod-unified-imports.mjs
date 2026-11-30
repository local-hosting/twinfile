#!/usr/bin/env node
/**
 * Replace retired `@local-hosting/twinfile-*` workspace names with `@twinfile/twinfile` subpaths.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), '..')

const REPLACEMENTS = [
  ['@local-hosting/twinfile-character/module', '@twinfile/twinfile/character/module'],
  ['@local-hosting/twinfile-context/module', '@twinfile/twinfile/context/module'],
  ['@local-hosting/twinfile-event/module', '@twinfile/twinfile/event/module'],
  ['@local-hosting/twinfile-place/module', '@twinfile/twinfile/place/module'],
  ['@local-hosting/twinfile-resource/module', '@twinfile/twinfile/resource/module'],
  ['@local-hosting/twinfile-story/module', '@twinfile/twinfile/story/module'],
  ['@local-hosting/twinfile-character/character', '@twinfile/twinfile/character'],
  ['@local-hosting/twinfile-context/catalog/', '@twinfile/twinfile/context/catalog/'],
  ['@local-hosting/twinfile-context/types/', '@twinfile/twinfile/context/types/'],
  ['@local-hosting/twinfile-core/loro', '@twinfile/twinfile/loro'],
  ['@local-hosting/twinfile-core/ref', '@twinfile/twinfile/ref'],
  ['@local-hosting/twinfile-core/cli', '@twinfile/twinfile/cli'],
  ['@local-hosting/twinfile-core/mcp', '@twinfile/twinfile/mcp'],
  ['@local-hosting/twinfile-simulator/host', '@twinfile/twinfile/simulator/host'],
  ['@local-hosting/twinfile-core', '@twinfile/twinfile'],
  ['@local-hosting/twinfile-bridge', '@twinfile/twinfile/bridge'],
  ['@local-hosting/twinfile-simulator', '@twinfile/twinfile/simulator'],
  ['@local-hosting/twinfile-place', '@twinfile/twinfile/place'],
  ['@local-hosting/twinfile-character', '@twinfile/twinfile/character'],
  ['@local-hosting/twinfile-context', '@twinfile/twinfile/context'],
  ['@local-hosting/twinfile-story', '@twinfile/twinfile/story'],
  ['@local-hosting/twinfile-event', '@twinfile/twinfile/event'],
  ['@local-hosting/twinfile-resource', '@twinfile/twinfile/resource'],
]

const SCAN_DIRS = ['src', 'test', 'spec', '.']
const SCAN_ROOT_FILES = ['README.md']

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'dist' || name === 'node_modules') continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(ts|tsx|mts|md|mdx|yaml|json)$/.test(name)) out.push(p)
  }
  return out
}

function rewrite(text) {
  let out = text
  for (const [from, to] of REPLACEMENTS) {
    out = out.split(from).join(to)
  }
  return out
}

let n = 0
for (const rel of SCAN_DIRS) {
  const dir = join(pkgRoot, rel)
  try {
    for (const file of walk(dir)) {
      const before = readFileSync(file, 'utf8')
      const after = rewrite(before)
      if (after !== before) {
        writeFileSync(file, after)
        n += 1
      }
    }
  } catch {
    // optional dir
  }
}
for (const file of SCAN_ROOT_FILES) {
  const p = join(pkgRoot, file)
  try {
    const before = readFileSync(p, 'utf8')
    const after = rewrite(before)
    if (after !== before) {
      writeFileSync(p, after)
      n += 1
    }
  } catch {
    // optional
  }
}

console.info(`codemod-unified-imports: updated ${n} file(s)`)