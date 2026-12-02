/**
 * Browser-safe package root — contract narratives + twin head helpers (no bridge/crosswalk barrel).
 * @packageDocumentation
 */

export { createHeadTwinTypeModule, type HeadTwinTypeModuleOptions } from './twinfile/twin-type-module.js';
export { isRecord } from './doc/is-record.js';
export { err, ok, type Result, type TwinError } from './types/twin-error.js';
export { TWIN_HEAD_SUFFIX, type TwinKind } from './types/twin-kind.js';
export { twinHeadPath } from './path/twin-head-path.js';