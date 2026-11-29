import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseEnv } from 'node:util'

/**
 * Map keys for twinfile site dev: npm install, sibling local-hosting/geokit, or TF_GEOKIT_ROOT.
 *
 * @param {string} siteRoot Absolute path to packages/site
 * @returns {string | undefined}
 */
export function resolveGeokitRoot(siteRoot) {
  const fromEnv = process.env.TF_GEOKIT_ROOT?.trim()
  if (fromEnv && existsSync(join(fromEnv, 'package.json'))) {
    return resolve(fromEnv)
  }

  const siblingCheckout = resolve(siteRoot, '../../../../local-hosting/geokit')
  if (existsSync(join(siblingCheckout, 'package.json'))) {
    return siblingCheckout
  }

  const installed = resolve(siteRoot, 'node_modules/@local-hosting/geokit')
  if (existsSync(join(installed, 'package.json'))) {
    return installed
  }

  return undefined
}

/** @param {string} geokitRoot */
export function loadGeokitDotenv(geokitRoot) {
  const merged = {}
  const paths = [
    join(geokitRoot, '.env'),
    join(geokitRoot, '..', '..', '.env'),
  ]
  for (const dotenvPath of paths) {
    if (!existsSync(dotenvPath)) continue
    Object.assign(merged, parseEnv(readFileSync(dotenvPath, 'utf8')))
  }
  return merged
}