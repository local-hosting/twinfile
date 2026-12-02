/**
 * Node / CLI bridge surface — not re-exported from `core/index` (keeps browser `core/browser` clean).
 */

export { performBridgeImport } from './bridge/perform-bridge-import.js';
export {
  assertCrosswalkPlacement,
  clearCrosswalkCacheForTests,
  crosswalkPath,
  crosswalkRows,
  crosswalkValue,
  exportExternal,
  geotypeSlugForMapping,
  importExternal,
  loadCrosswalk,
  optionalCrosswalkValue,
  twinId,
  unmappedExt,
  writeImportedFiles,
  type CrosswalkRow,
  type ExternalSource,
  type GtfsInput,
  type ImportResult,
} from '@twinfile/twinfile/bridge';