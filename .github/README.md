# CI

**Canonical workflows:** this directory only (monorepo `twinfile/twinfile`).

| Workflow | Role |
| --- | --- |
| [`ci.yml`](workflows/ci.yml) | `yarn check:twinfile` on push/PR |
| [`guard-main.yml`](workflows/guard-main.yml) | reject direct pushes to `main` (PR merges only) |
| [`publish-local-hosting.yml`](workflows/publish-local-hosting.yml) | npm publish for `@local-hosting/*` packages |

**Install:** **`yarn install`** resolves **`@westlane/pino-blanc`** and **`@local-hosting/geokit`** (public on GitHub Packages) plus scoped **`@local-hosting/*`** / **`@twinfile/*`** from **npm.pkg.github.com**. Set **`NODE_AUTH_TOKEN`** = **`TF_PACKAGES_TOKEN`** (`read:packages`). See [`.npmrc.example`](../.npmrc.example).

**Vitest:** `check-workspace` sets **`TF_TWINFILE_ROOT`** to the repo root. Overlay integration tests run only when **`TF_RIVER_TWINFILE_ROOT`** points at a river overlay checkout (optional locally; not cloned in CI).

**Env:** Set **`TF_TWINFILE_ROOT`** when running tools outside the repo. Catalog paths derive from it — see [`catalog-layout.ts`](../packages/twinfile/src/core/paths/catalog-layout.ts) and [glossary — repository layout](../packages/twinfile/spec/doc/glossary.md#repository-layout-prose).