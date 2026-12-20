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
