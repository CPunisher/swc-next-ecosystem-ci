# AGENTS.md

Ecosystem CI harness for `@swc-next/minifier`.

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

## Triaging Failures

- Confirm the failure is caused by minification (disappears when minification is bypassed) and isolate the specific input file/chunk.
- Reduce the issue to a minimal standalone reproduction using `@swc-next/minifier` (`minifySync`) directly (e.g. a `node -e` command importing `SWC_MINIFIER_PATH` with the same options used in `shared.ts`).
- Include the exact minimal input, `minifySync` options, actual minified output, and the observable runtime/syntax divergence between the unminified input and minified output.
- If a failure cannot be reproduced as a semantic or syntax bug through `@swc-next/minifier` directly, treat it as a false positive: fix the harness or add a documented exclusion to `SKIPPED.md`.
