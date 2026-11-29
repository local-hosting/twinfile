# CI

**Canonical workflows:** this directory only (monorepo `twinfile/twinfile`).

| Workflow | Role |
| --- | --- |
| [`ci.yml`](workflows/ci.yml) | `yarn check:twinfile` on push/PR |
| [`guard-main.yml`](workflows/guard-main.yml) | reject direct pushes to `main` (PR merges only) |
| [`publish-local-hosting.yml`](workflows/publish-local-hosting.yml) | npm publish for `@local-hosting/*` packages |

**Install:** **`@local-hosting/logger`** and **`@local-hosting/geokit`** from **npmjs** (no token). **`@local-hosting/geotypes`** / **`@twinfile/*`** from **GitHub Packages** with **`NODE_AUTH_TOKEN`** = **`TF_PACKAGES_TOKEN`** (`read:packages`). See [`.npmrc.example`](../.npmrc.example).

**Vitest:** `check-workspace` sets **`TF_TWINFILE_ROOT`** to the repo root. Overlay integration tests run only when **`TF_RIVER_TWINFILE_ROOT`** points at a river overlay checkout (optional locally; not cloned in CI).

**Site map keys:** **`@local-hosting/geokit`** from npmjs; optional **`TF_GEOKIT_ROOT`** → [`local-hosting/geokit`](https://github.com/local-hosting/geokit) checkout (auto-detected as `../../../../local-hosting/geokit` when sibling repos share a parent folder).

**Env:** Set **`TF_TWINFILE_ROOT`** when running tools outside the repo. Catalog paths derive from it — see [`catalog-layout.ts`](../packages/twinfile/src/core/paths/catalog-layout.ts) and [glossary — repository layout](../packages/twinfile/spec/doc/glossary.md#repository-layout-prose).