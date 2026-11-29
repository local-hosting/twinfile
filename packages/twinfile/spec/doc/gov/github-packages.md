# GitHub Packages

## Twinfile org (`@twinfile/*`, `@local-hosting/twinfile`)

Repos in the **twinfile** GitHub org publish npm artifacts to **GitHub Packages** (`access: restricted` where private). Consumers use semver installs — not sibling git checkouts — with registry auth (see repo [`.npmrc.example`](../../../../../.npmrc.example)).

Target layout (when split across repos):

```text
twinfile/spec    → @twinfile/spec (or @local-hosting/twinfile)
twinfile/core    → @twinfile/core
```

This monorepo still bundles workspaces until those repos exist; **`yarn install`** at the root uses GitHub Packages for external deps.

## External open source (not twinfile org)

| Package | Registry |
| --- | --- |
| [`@local-hosting/geotypes`](https://github.com/local-hosting/geotypes) | GitHub Packages (external OSS) |
| [`@local-hosting/geokit`](https://github.com/local-hosting/geokit) | GitHub Packages (**public** visibility) |
| [`@westlane/pino-blanc`](https://github.com/westlane/pino-blanc) | GitHub Packages (**public** visibility) |

Twinfile does not run geotypes’ repo checks inside **`yarn check:twinfile`** — only the installed package.

## Publishing

- **spec**: Actions → **publish** workflow (`workflow_dispatch` or tag `v*`).
- **core**: run **publish** after `@local-hosting/twinfile` is on the registry; pins `1.0.0-draft.1` in the published manifest.

Install as a org member:

```ini
@twinfile:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=<GITHUB_TOKEN or PAT with read:packages>
```

```bash
yarn add @local-hosting/twinfile@1.0.0-draft.1
```
