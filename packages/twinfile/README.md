# @twinfile/twinfile

Published **library** for Twinfile core, catalog types, bridge, and simulator. The **`twin`** executable lives in [**@twinfile/cli**](https://github.com/twinfile/cli) (separate repo).

## Layout

| Path | Role |
| --- | --- |
| `src/core`, `src/bridge`, `src/simulator` | Runtime modules |
| `src/core/cli` | Programmatic CLI helpers (`@twinfile/twinfile/cli` export) |
| `src/catalog/*` | Character, context, story, place, event, resource |
| `spec/` | Normative schemas and docs (not a separate npm package) |
| `dist/` | Publish output (barrel + `./bridge`, `./loro`, `./simulator`) |

Single npm name only — import `@twinfile/twinfile` and documented subpaths (`/bridge`, `/loro`, `/place`, `/character`, `/simulator`, …). Retired `@local-hosting/twinfile-core`, `-place`, etc. are not published or used in source.

Build: `yarn build` from this folder. Tests and vitest resolve the `development` condition on `package.json#exports` (source under `src/`).