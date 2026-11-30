import {
  resolveGoldenSceneRun,
  resolvePlaceExamplesCatalogRoot,
  resolveTwinfileRoot,
} from '@twinfile/twinfile';

export function testExamplesRoot(importMetaDir: string): string {
  return resolvePlaceExamplesCatalogRoot(resolveTwinfileRoot(importMetaDir));
}

export function testTwinfileRoot(importMetaDir: string): string {
  return resolveTwinfileRoot(importMetaDir);
}

export function goldenSceneRun(importMetaDir: string, runId: string): string {
  return resolveGoldenSceneRun(runId, testTwinfileRoot(importMetaDir));
}

export function testCatalogRoots(importMetaDir: string): { examplesRoot: string } {
  return {
    examplesRoot: testExamplesRoot(importMetaDir),
  };
}