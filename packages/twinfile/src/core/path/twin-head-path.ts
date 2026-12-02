import { TWIN_HEAD_SUFFIX } from '../types/twin-kind.js';

/** Head path for a unit folder — no `node:fs` / `node:path` (browser-safe). */
export function twinHeadPath(unitDir: string): string {
  const normalized = unitDir.replace(/\\/g, '/').replace(/\/$/, '');
  const segment = normalized.split('/').pop() || 'unit';
  return `${normalized}/${segment}${TWIN_HEAD_SUFFIX}`;
}