# swc-next-ecosystem-ci

Ecosystem CI for `@swc-next/minifier`. Each directory co-locates a harness with the projects that use it (`rollup/`, `rsbuild/`, `webpack/`, `vite/`, `vitest/`, `node/`).

## Usage

```bash
# List suites
pnpm test

# Run by suite name or harness group
pnpm test zod marked
pnpm test vitest
pnpm test all

# Custom @swc-next/minifier entry (default: ../swc-experimental/npm/minifier/dist/index.js)
SWC_MINIFIER_PATH=/path/to/minifier/dist/index.js pnpm test zod
```
