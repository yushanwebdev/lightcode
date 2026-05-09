# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

Bun workspace monorepo. Workspaces are declared as `apps/*` and `packages/*` (no `packages/` yet). All apps share the root `tsconfig.json` via `extends`.

- `apps/cli` (`@lightcode/cli`): terminal UI built on OpenTUI's React reconciler. Entry `src/index.tsx`. JSX is configured with `jsxImportSource: "@opentui/react"`, so intrinsic elements like `<box>`, `<text>`, `<ascii-font>` come from OpenTUI, not the DOM. The renderer is created imperatively with `createCliRenderer()` and mounted via `createRoot(renderer).render(<App />)`.
- `apps/server` (`@lightcode/server`): Hono app. Entry `src/index.ts` exports `{ port, fetch }` for Bun's default-export server contract (no explicit `Bun.serve` call). Port is read from `PORT`, defaulting to 3000.

## Commands

Run from the repo root:

- `bun install` — install across all workspaces. `bunfig.toml` pins `linker = "isolated"`, so do not switch to hoisted without reason.
- `bun run dev:server` — watch-mode Hono server.
- `bun run dev:cli` — watch-mode TUI. Interactive scripts use `bun run --cwd <path>` rather than `bun --filter`, because `--filter` does not forward stdin/TTY correctly to OpenTUI.
- `bun run typecheck` — runs `tsc --noEmit` across every workspace via `bun --filter '*' typecheck`. Each app has its own `typecheck` script; there is no root-level `tsc` invocation.

Per-app scripts (run with `bun run --cwd apps/<name> <script>`): `dev`, `start`, `typecheck`.

There is no test runner, linter, or build step wired up yet. Do not invent commands — add them deliberately if needed.

## TypeScript conventions

The root `tsconfig.json` is strict and ESM-only:

- `module: "Preserve"` with `moduleResolution: "bundler"` and `allowImportingTsExtensions: true`. Imports of `.ts`/`.tsx` paths are expected; do not add `.js` shims.
- `verbatimModuleSyntax: true` — type-only imports must use `import type`.
- `noUncheckedIndexedAccess: true` — array/object index access returns `T | undefined`.
- `types: ["bun"]` at the root, so Bun globals (`Bun`, `process`) are typed everywhere.

The CLI tsconfig adds `jsx: "react-jsx"` and `jsxImportSource: "@opentui/react"`; the server tsconfig is unmodified beyond `include`.

## Notes for changes

- When adding a new workspace, create it under `apps/` or `packages/` and give it a `typecheck` script so `bun run typecheck` picks it up.
- The CLI is not a plain React app. Reaching for `react-dom`, web DOM APIs, or web-styled components will not work; stay within OpenTUI's component set and the `@opentui/core` imperative API.
- The server returns `{ port, fetch }` as the module default export. Do not replace this with `Bun.serve(...)` unless you also remove the default export.
