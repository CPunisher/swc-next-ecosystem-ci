# Skipped Tests & Noise Exclusions

This document tracks all tests and paths intentionally skipped or excluded across suites so CI failures reflect real `@swc-next/minifier` issues rather than upstream snapshot or harness noise.

## Global Path Exclusions (`shared.ts`)

| Pattern | Reason |
| --- | --- |
| `node_modules/` | Third-party dependencies; only minify the target project's own code. |
| `dist/` | Prevents Vitest source-transform suites (e.g. `vue`) from minifying prebuilt global IIFE bundles like `packages/vue/dist/vue.global.js` as ES modules (which would mangle global `var Vue`). |
| `test/`, `tests/`, `__tests__/`, `__mocks__/`, `*.test.*`, `*.spec.*` | Test files and test helpers often rely on unmangled class/function names (e.g. `noble-hashes`'s `test/utils.ts` checks `v.constructor?.name === 'Test'`) or inline snapshots. |

## Per-Suite Skips

### `node/graphql.ts`

| Skipped | Reason |
| --- | --- |
| `src/type/__tests__/validation-test.ts` (`checks each shared unbreakable OneOf subgraph once`) | Uses `spyOnMethod` with `stack.includes('detectInputObjectNonFiniteValues')`, which expects an unmangled internal function name in stack traces. |

### `rollup/rollup.ts`
Filtered via `mocha --invert --grep`:

| Pattern | Reason |
| --- | --- |
| `class-name-conflict`, `default-exports-of-anonymous-class`, `default-named-class-in-cycle`, `unused-anonymous-default-classes`, `system-export-.*names` | Asserts unmangled class/function `.name` values. |
| `cycles-export-star`, `cycles-default-anonymous-function-hoisted`, `member-expression-assignment-in-function`, `namespace-reassign-import-fails`, `namespace-update-import-fails`, `nested-async-statements`, `tree-shake-variable-declarations-2`, `resolve-dynamic-import-relative-composite-id` | Asserts exact unminified output code strings or regexes. |
| `sourcemap-.*generatebundle`, `sourcemap-scopes-editor-auto`, `transform-without-code`, `invalid-ignore-list-function`, `invalid-transform-source-function` | Asserts exact unminified sourcemap/generateBundle output or Rollup-internal sourcemap hook error checks. |
| `options-hook`, `options-async-hook`, `bundle-facade-order`, `emit-chunk-hash`, `function-use-strict-directive-removed`, `validate-output` | Asserts exact plugin list equality (broken by injecting `swc-next-minifier`), unminified chunk hashes, or Rollup-specific error formatting. |

### `vite/vite.ts`

| Skipped | Reason |
| --- | --- |
| `playground/legacy` | Expects ES5-compatible output; harness currently targets `es2022`. |
| `playground/worker` | Asserts exact unminified template-literal quote style (e.g. ``new Worker(`/es/assets...`)``), whereas minifier folds static template literals to double-quoted strings. |

### `vite/astro.ts`

| Skipped | Reason |
| --- | --- |
| `packages/astro/test/units/build/server-islands.test.ts` (2 tests) | Asserts unmangled local variable name `serverIslandMap = new Map(...)`, whereas minifier mangles the local binding (`var a = new Map(...); export { a as serverIslandMap }`). |
| `packages/astro/test/cli.test.ts` | Runs `astro check` (`tsc` / language-server CLI, no JS minification) which frequently times out or hangs. |

### `vite/qwik.ts`

| Skipped | Reason |
| --- | --- |
| `e2e/qwik-e2e/tests/qwikrouter/ssg-snapshot.e2e.ts` (`preloader chunk brotli size stays within budget`) | Hardcoded brotli byte budget tuned for upstream minifier output rather than runtime correctness. |

### `vite/tanstack-start.ts`

| Skipped | Reason |
| --- | --- |
| `rsbuild`, `dev`, `vue-start`, and `solid-start` Nx E2E matrix targets (runs `tanstack-react-start-e2e-basic` `vite-ssr` / `vite-spa` / `vite-prerender` only) | Full upstream `vite-ecosystem-ci:test` runs 25+ sequential Playwright matrices (15+ min) including non-Vite (`rsbuild`) and dev-mode targets. |

### `vitest/hono.ts`

| Skipped | Reason |
| --- | --- |
| `src/client/client.test.ts` (`Returns a function source with function.toString`) | Asserts `fn.toString()` contains the unmangled name `function proxyCallback`. |
| `build/jsx-types.test.ts` | Only runs `tsc` on `.d.ts` declarations (no JS runtime execution) and can hit Vitest's 5s timeout under load. |

### `vitest/svelte.ts`

| Skipped | Reason |
| --- | --- |
| `-t "^(?!.*\\binspect)"` | `inspect*` tests assert unmangled function names in JS error stack traces (e.g. `at $effect` vs mangled `at d`). |

### `vitest/zod.ts`

| Skipped | Reason |
| --- | --- |
| `@zod/treeshaking` (only runs `packages/zod`) | Requires prebuilt `dist` artifacts from `nub run build` (`packageManager: "nub"` is stripped during install so `pnpm` can install dependencies). |
