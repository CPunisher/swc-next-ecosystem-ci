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

### `node/eslint.ts`

| Skipped | Reason |
| --- | --- |
| `RuleTester error locations` | Asserts exact unminified stack-trace line formatting from `lib/rule-tester/rule-tester.js`. |
| `no-invalid-this` | Fails on unminified upstream `lib/` due to `@typescript-eslint/parser` version drift under `npm install` (no lockfile in `eslint/eslint`). |

### `node/undici.ts`

| Skipped | Reason |
| --- | --- |
| `test/fetch/bundle.js` | Asserts preserved `/*!` legal comments, whereas the harness runs with `comments: 'none'`. |

### `rollup/rollup.ts`
Filtered via `mocha --invert --grep`:

| Pattern | Reason |
| --- | --- |
| `class-name-conflict`, `default-exports-of-anonymous-class`, `default-named-class-in-cycle`, `unused-anonymous-default-classes`, `system-export-.*names` | Asserts unmangled class/function `.name` values. |
| `cycles-export-star`, `cycles-default-anonymous-function-hoisted`, `member-expression-assignment-in-function`, `namespace-reassign-import-fails`, `namespace-update-import-fails`, `nested-async-statements`, `tree-shake-variable-declarations-2`, `resolve-dynamic-import-relative-composite-id` | Asserts exact unminified output code strings or regexes. |
| `sourcemap-.*generatebundle`, `sourcemap-scopes-editor-auto`, `transform-without-code`, `invalid-ignore-list-function`, `invalid-transform-source-function` | Asserts exact unminified sourcemap/generateBundle output or Rollup-internal sourcemap hook error checks. |
| `options-hook`, `options-async-hook`, `bundle-facade-order`, `emit-chunk-hash`, `function-use-strict-directive-removed`, `validate-output` | Asserts exact plugin list equality (broken by injecting `swc-next-minifier`), unminified chunk hashes, or Rollup-specific error formatting. |

### `rsbuild/rsbuild.ts`

| Skipped | Reason |
| --- | --- |
| `browserslist/*`, `module-federation/v1-basic`, `module-federation/v2-basic`, `plugin-svelte/transpile`, `plugin-vue/sfc-in-node-modules`, `source/source-include*` | Harness targets `es2022`, which introduces ES2015+/ES2020 (`?.`) syntax rejected by `@rsbuild/plugin-check-syntax` / downgraded browserslist assertions. |
| `manifest/filter`, `output/legal-comments`, `performance/resource-hints-prefetch`, `output/charset`, `performance/remove-console`, `optimization/js-minify-always`, `optimization/js-minify-options-array` | Harness uses fixed minifier options (`comments: 'none'`, no `.LICENSE.txt` extraction, no `dropConsole`, no `ascii` charset, no dev minification). |
| `environments/import-meta-env-ssr`, `plugin-react/jsx-runtime-preserve`, `plugin-react/react-compiler`, `print-file-size/diff`, `source-map/extract`, `source-map/multi-environments`, `syntax-ts/const-enum` | Asserts unminified code strings, raw JSX preservation (`minifySync` parses JS only), gzip/brotli/sourcemap snapshots/column mappings, or upstream constant-folding of `1 .toFixed(1)`. |

### `webpack/webpack.ts`

| Skipped | Reason |
| --- | --- |
| `loaders › css-loader`, `parsing › syntax` | Fails on upstream `ajv/dist/compile/codegen` peer dependency resolution error under `npm install --legacy-peer-deps`. |

### `vite/vite.ts`

| Skipped | Reason |
| --- | --- |
| `playground/legacy` | Expects ES5-compatible output; harness currently targets `es2022`. |
| `playground/worker` | Asserts exact unminified template-literal quote style (e.g. ``new Worker(`/es/assets...`)``), whereas minifier folds static template literals to double-quoted strings. |
| `playground/assets` (`css and assets in css in build watch`) | Build-watch `waitForRebuild` idle polling times out under load. |
| `playground/dynamic-import` (`should not preload for non-analyzable urls`) | Asserts exact minified output regex `/\.jss\);/`. |
| `playground/js-sourcemap` (2 tests) | Asserts exact inline sourcemap snapshots tuned for upstream minifier output. |

### `vite/astro.ts`

| Skipped | Reason |
| --- | --- |
| `packages/astro/test/units/build/server-islands.test.ts` (2 tests) | Asserts unmangled local variable name `serverIslandMap = new Map(...)`, whereas minifier mangles the local binding (`var a = new Map(...); export { a as serverIslandMap }`). |
| `packages/astro/test/cli.test.ts` | Runs `astro check` (`tsc` / language-server CLI, no JS minification) which frequently times out or hangs. |
| `packages/astro/test/collection-storage.test.ts` (`is rejected by the types`), `packages/astro/test/content-collections-type-inference.test.ts` (via `ECOSYSTEM_CI=true`) | Pure `tsc --noEmit` checks that require `.d.ts` outputs omitted by `pnpm run build:ci` (no JS minification). |
| `packages/astro/test/ssr-script.test.ts` (`Inlined scripts get included without base path in the script`), `packages/astro/test/reuse-injected-entrypoint.test.ts` (quote expectation) | Asserts Vite 8 Oxc minifier's backtick quote style (``console.log(`...`);``), whereas `@swc-next/minifier` emits double quotes (`console.log("...");`). |
| `packages/astro/test/astro-component-bundling.test.ts` (`should not include Astro components in client bundles`) | Asserts exact Oxc-inlined output `/^<script type="module">console.log\(\{\}\);<\/script>$/`, whereas `@swc-next/minifier` emits `var AstroComponent_default={};console.log(AstroComponent_default);`. |

### `vite/sveltekit.ts`

| Skipped | Reason |
| --- | --- |
| `test:dev` (runs `pnpm run test:kit:build` only) | Dev-mode tests do not run JS minification and can flake on Vite's dev HMR error overlay intercepting clicks in `test/apps/basics`. |

### `vite/nuxt.ts`

| Skipped | Reason |
| --- | --- |
| Non-canonical fixture matrix variants (runs `--project fixtures:vite-built-default-manifest-on` only) | Other `fixtures:vite-*` variants are either dev-mode or skip ~80–90% of tests via `runsOnceInMatrix` guards. |
| `test/worker-assets.test.ts` | Regex-matches `/[\w.-]+\.wasm/g` across emitted JS, catching a source comment (`// .../shared.wasm?url`) left in Vite's worker sub-build (which does not inherit top-level `plugins`). |

### `vite/waku.ts`

| Skipped | Reason |
| --- | --- |
| `yarn monorepo` (`--grep-invert "yarn monorepo"`) | Spawns `yarn install`, which is not supported per repo conventions. |

### `vite/qwik.ts`

| Skipped | Reason |
| --- | --- |
| `e2e/qwik-e2e/tests/qwikrouter/ssg-snapshot.e2e.ts` (`*brotli size*` budget tests) | Hardcoded brotli byte budgets tuned for upstream minifier output rather than runtime correctness. |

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
| `-t "^(?!.*(\\binspect\|bind-this-raw\|component-nested-deep\|ondestroy-before-cleanup))"` | `inspect*` tests assert unmangled function names in JS error stack traces (e.g. `at $effect` vs mangled `at d`). The 3 `bind_this` tests hit a Vite `ssrTransform` scope bug on valid ES6 `import { mark_as_component as o } ...; export function bind_this(t = o()) { var o = n.r; }` (works in Node ESM, fails only when Vite skips rewriting `o` in default params). |

### `vitest/zod.ts`

| Skipped | Reason |
| --- | --- |
| `@zod/treeshaking` (only runs `packages/zod`) | Requires prebuilt `dist` artifacts from `nub run build` (`packageManager: "nub"` is stripped during install so `pnpm` can install dependencies). |

### `vitest/mermaid.ts`

| Skipped | Reason |
| --- | --- |
| `timing` and `language-budget` projects, plus `packages/bench` (2,162 files) and `packages/conformance` (788 files) | Benchmark/conformance suites exceed 25 min on 4-core CI runners; runs core `packages/mermaid`, `packages/core`, `packages/shared`, layout engines, and main diagram packages instead (all minified under `packages/`). |

### `vitest/chartjs.ts`

| Skipped | Reason |
| --- | --- |
| `test/specs/core.config.spec.js` | Snapshots unmangled internal function names (e.g. `[Function _getLabelForValue]` vs `[Function h]`). |
| `firefox` Vitest browser project (runs `--project unit --project chromium` only) | Avoids duplicating the Chromium browser suite and requiring Firefox binaries. |
