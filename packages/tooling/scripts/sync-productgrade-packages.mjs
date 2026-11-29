#!/usr/bin/env node
/**
 * One-way sync: fieldwisehq/productgrade/{axm,pcm,sam,jsm,ipm} → twinfile org checkouts.
 * Skips node_modules, .yarn, dist.
 *
 * Destination: TF_TWINFILE_ORG or sibling `…/GitHub/twinfile` of fieldwisehq.
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const twinfileStackRoot = join(dirname(fileURLToPath(import.meta.url)), '../../..')
const orgSiblingRoot = dirname(dirname(twinfileStackRoot))
const defaultOrgRoot = join(orgSiblingRoot, 'twinfile')
const orgRoot = process.env.TF_TWINFILE_ORG?.trim() || defaultOrgRoot
const defaultPgRoot = join(orgSiblingRoot, 'fieldwisehq', 'productgrade')
const pgRoot = process.env.TF_PRODUCTGRADE_ROOT?.trim() || defaultPgRoot

const PACKAGES = ['axm', 'pcm', 'sam', 'jsm', 'ipm']
const SKIP_DIRS = new Set(['node_modules', '.yarn', 'dist', 'coverage', '.git', '.history-filter'])
const SKIP_FILES = new Set(['.DS_Store'])

function shouldSkip(name) {
  return SKIP_DIRS.has(name) || SKIP_FILES.has(name)
}

function mirrorPackage(pkg) {
  const src = join(pgRoot, pkg)
  const dest = join(orgRoot, pkg)
  if (!existsSync(join(src, 'package.json'))) {
    console.error(`[sync-productgrade] missing ${src}/package.json`)
    process.exit(1)
  }
  for (const name of readdirSync(src)) {
    if (shouldSkip(name)) continue
    const from = join(src, name)
    const to = join(dest, name)
    if (name === 'scripts' && pkg === 'axm') {
      continue
    }
    cpSync(from, to, { recursive: true, force: true })
  }
  const pkgPath = join(dest, 'package.json')
  const pkgJson = JSON.parse(readFileSync(pkgPath, 'utf8'))
  pkgJson.repository = {
    type: 'git',
    url: `https://github.com/twinfile/${pkg}.git`,
  }
  writeFileSync(pkgPath, `${JSON.stringify(pkgJson, null, 2)}\n`)
  console.info(`[sync-productgrade] ${pkg} ← ${src} → ${dest}`)
}

if (!existsSync(pgRoot)) {
  console.error(`[sync-productgrade] no source at ${pgRoot}`)
  process.exit(1)
}

mkdirSync(orgRoot, { recursive: true })
for (const pkg of PACKAGES) {
  mirrorPackage(pkg)
}

console.info(`[sync-productgrade] done — commit and push each twinfile/${'{axm,…}'} repo`)