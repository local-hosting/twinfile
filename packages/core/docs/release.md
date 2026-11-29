# Release 0.1.0

> **Monorepo:** publish and CI for `@local-hosting/*` use [`.github/workflows/publish-local-hosting.yml`](../../../.github/workflows/publish-local-hosting.yml) and root [`ci.yml`](../../../.github/workflows/ci.yml).

## Shipped in git

- Tag **`v0.1.0`** on [`packages/core`](https://github.com/local-hosting/twinfile/tree/main/packages/core) (`e1931ef` + publish fixes)
- Tag **`v1.0.0-draft.1`** on [`packages/twinfile`](https://github.com/local-hosting/twinfile/tree/main/packages/twinfile) (npm package already on GitHub Packages if publish returned 409)
- [CHANGELOG.md](../CHANGELOG.md) for `@local-hosting/twinfile-core@0.1.0`

## One-time CI / publish setup (org)

Set org/repo secret **`TF_PACKAGES_TOKEN`** (PAT with `repo`, `read:packages`, `write:packages`) on **`local-hosting/twinfile`**:

```bash
gh secret set TF_PACKAGES_TOKEN --repo local-hosting/twinfile
```

## Publish `@local-hosting/twinfile-core`

```bash
gh workflow run publish-local-hosting.yml --repo local-hosting/twinfile --ref main
```

Install:

```ini
@twinfile:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=<token with read:packages>
```

```bash
npm install @local-hosting/twinfile-core@0.1.0
```

## Post-0.1 (not in this release)

Runners, MCP, viewer, plane repo slimming. Venue layout uses core **`resolvePlaceMount`** ([archived-venue-to-place](../../spec/doc/migration/venue-to-place.md)).