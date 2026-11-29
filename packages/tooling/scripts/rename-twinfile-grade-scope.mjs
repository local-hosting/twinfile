#!/usr/bin/env node
/** @productgrade/* → @twinfile/* and github.com/productgrade → github.com/twinfile/twinfile */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.argv[2]
if (!ROOT) {
  console.error('usage: rename-twinfile-grade-scope.mjs <root>')
  process.exit(1)
}

const SKIP = new Set(['node_modules', '.git', 'dist', '.yarn', 'coverage'])
const EXT = /\.(json|md|ts|tsx|mjs|cjs|js|yml|yaml)$/i

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const p = join(dir, name)
    let st
    try {
      st = statSync(p)
    } catch {
      continue
    }
    if (st.isDirectory()) walk(p, out)
    else if (EXT.test(name) || name === 'AGENTS.md') out.push(p)
  }
  return out
}

function rewrite(text) {
  return text
    .replaceAll('@productgrade/', '@twinfile/')
    .replaceAll('github.com/productgrade/', 'github.com/twinfile/')
    .replaceAll('PRODUCTGRADE_ROOT', 'TWINFILE_GRADE_ROOT')
    .replaceAll('productgrade/', '')
}

let n = 0
for (const file of walk(ROOT)) {
  const before = readFileSync(file, 'utf8')
  const after = rewrite(before)
  if (after !== before) {
    writeFileSync(file, after.endsWith('\n') ? after : `${after}\n`)
    n++
  }
}
console.log(`[rename-twinfile-grade-scope] ${n} files under ${ROOT}`)