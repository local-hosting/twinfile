# Twinfile stack boundaries

Maintainer note. The public docs site no longer publishes this page. Adopters start at [Author a place](src/app/author/page.mdx).

## Self-standing open stack (this repo)

```text
@twinfile/twinfile     JSON Schema + conf vectors
       ↓
@twinfile/twinfile     load · validate · build · lock · OCI
       ↓
@twinfile/cli          twin CLI (sibling repo)
       ↓
examples (golden catalog) + @twinfile/twinfile/simulator (events / viewer)
```

**Authoritative model:** Twinfile units (`twinfile/name:semver`, `place/` layers, `Place.data`, plans, scenarios). **Not** archived venue YAML trees, **not** AXM six-plane docs.

**Host production path:** `twin pull` → build → run/disclose (OCI digest pins). Local dev: `resolveExamplePlace` + `packages/twinfile/src/catalog/place/examples/twin.local.yaml`.

## Public web (separate from open-stack repos)

| URL | GitHub | Role |
| --- | --- | --- |
| [twinfile.org](https://twinfile.org) | [`packages/site/`](.) in [`twinfile/twinfile`](https://github.com/twinfile/twinfile) | Guides and JSON Schema URLs |
| [accord.fm](https://accord.fm) | `accord-labs/accord.fm` | Accord Labs — local-first AI |

CLI static output (disclose HTML, viewer) shares CSS via [`src/styles/twinfile-output.css`](src/styles/twinfile-output.css) when `@twinfile/twinfile` is checked out beside this tree.

## What we deliberately omit from core

- Closed-host persistence imports (see `packages/twinfile/scripts/check-open-standard.mjs`)
- Six-plane product compose (place mounts, grade strategy planes)
- Automated venue YAML→place migrator (repo [archived](https://github.com/twinfile/twinfile/tree/main/packages/twinfile/spec/doc/migration); hand port via [archived-venue-to-place](../twinfile/spec/doc/migration/venue-to-place.md))
