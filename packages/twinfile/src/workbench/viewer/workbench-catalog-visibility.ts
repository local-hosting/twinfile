import type { TwinfileUseMode } from '@twinfile/twinfile';

export type WorkbenchCatalogEntryWithMode = { mode?: TwinfileUseMode };

/** Catalog entries visible in workbench browse (session chooses active events at runtime). */
export function workbenchCatalogEntryVisibleInMode(
  _unit: WorkbenchCatalogEntryWithMode,
  _mode?: TwinfileUseMode,
): boolean {
  return true;
}
