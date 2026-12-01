/** Browser-safe bridge surface — no crosswalk YAML / disk I/O. */
export {
  asImportRecord,
  packPlaceUnit,
  readImportName,
  twinId,
  TWIN_HEAD_SUFFIX,
  withImportExt,
} from './place-kit.js';
export type { BridgeRole } from './types.js';