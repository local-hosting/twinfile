# Deploy twinfile.org

This repository is the docs app. Vercel project root is the repository root (not a `docs/` subdirectory).

## Vercel

1. Vercel **Root Directory:** `packages/site` (monorepo [`twinfile/twinfile`](https://github.com/twinfile/twinfile))
2. **Root Directory:** repository root
3. **Environment:** `NEXT_PUBLIC_SITE_URL=https://twinfile.org`, `NEXT_PUBLIC_MARKETING_SITE_URL=https://accord.fm`
4. **Domain:** `twinfile.org`

The build runs `scripts/sync-schemas.mjs`. Inside the monorepo root no env is needed; when building from elsewhere, set `TF_TWINFILE_ROOT`.

## CI

The docs site embeds a local YAML studio under `src/twinfile-studio/`. Example Twinfiles resolve from `catalog/place/examples` under the repo root (or `TF_TWINFILE_ROOT`).

CI uses **`GITHUB_TOKEN`** with `packages: read` (via the foothold install action).

JSON Schema responses under `/schemas/:path*` send a public cache header and `Access-Control-Allow-Origin: *`.

## Local

```bash
cp .env.example .env.local
yarn install   # from the workspace root
yarn dev
```
