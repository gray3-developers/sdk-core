# Developing @gray3/core

Chain catalog, capabilities and `GrayError`. User docs: <https://docs.gray3.io/sdks/core/catalog>. This file is for contributors and is not published to npm.

## Before you start

Node.js 20+, pnpm 11. From the repo root: `pnpm install`.

## Build and test

```bash
pnpm --filter @gray3/core run build
pnpm --filter @gray3/core test
pnpm --filter @gray3/core run typecheck
```

- Other SDKs import this one through the workspace (`workspace:*`); rebuild it before testing them.
- Public API changes: update `README.md`, the docs site page (`frontends/docs/src/content/sdks/`),
  and [`graphify/sdks.md`](../../graphify/sdks.md). Breaking changes go in the docs changelog.
- No vendor names in errors, README or comments: this code ships publicly.

## Publish

[`deployment/sdks/README.md`](../../deployment/sdks/README.md) (order: core → client → keystore → cloud).
