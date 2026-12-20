# AGENTS.md

Ecosystem CI harness for `@swc-next/minifier`.

## Layout

Each harness directory co-locates its integration (`index.ts`) with the suites that use it:

- `run.ts` — CLI entry point (`pnpm test <suite | group | all>`), runs suites sequentially.
- `shared.ts` — `@swc-next/minifier` loader (`SWC_MINIFIER_PATH`, defaults to `../swc-experimental/npm/minifier/dist/index.js`), `minify()`, `shouldMinify()`, `exec()`, `runInRepo()`.
- `rollup/` — Rollup `renderChunk` plugin (`index.ts`) + Rollup `test/function`.
- `rsbuild/` — Rsbuild `processAssets` plugin + `_index.js` ESM re-export wrapper (`index.ts`) + Rsbuild e2e.
- `vite/` — Vite build plugin (`build.minify: false`, keeps `cssMinify: true`) + `_index.js` ESM re-export wrapper (`index.ts`) + Vite & Vite ecosystem suites.
- `vitest/` — Vitest `enforce: 'post'` `transform` plugin + temporary `.swc-vitest.config.mjs` wrapper (`index.ts`) + Vitest library suites.
- `node/` — Node `module.registerHooks()` loader (`loader.ts`), `runWithNodeLoader()`, `minifyAndTest()` (`index.ts`) + pure Node suites.

## Commands

Requires Node >= 24 (native TypeScript execution and `module.registerHooks`) and `pnpm`.

```bash
pnpm test                # List suites
pnpm test <suite...>     # Run one or more suites (e.g. `pnpm test rollup svelte`)
pnpm test <group>        # Run a harness group (e.g. `pnpm test vitest`)
pnpm test all            # Run all suites
pnpm typecheck           # Type-check with TypeScript 7 (`tsc --noEmit`)
```

## Conventions

- Keep files minimal and flat inside each harness directory; avoid unnecessary abstractions or defensive boilerplate.
- Use official `devDependencies` types (`rollup`, `vite`, `@rsbuild/core`, `@types/node`) instead of hand-written plugin interfaces.
- Pin every upstream repository to an exact 40-char commit SHA.
- Do not add suites that require `yarn` or live external network access.
- Every skipped/excluded test must have a clear non-minifier reason (e.g. unminified snapshot assertion, unmangled `fn.toString()` check, or unrelated CLI hang) and be documented in `SKIPPED.md`.
