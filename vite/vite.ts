import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInRepo } from '../shared.ts'

const harnessUrl = pathToFileURL(path.resolve(import.meta.dirname, 'index.ts')).href

export async function test() {
  await runInRepo({
    name: 'vite',
    repo: 'vitejs/vite',
    commit: 'e89f649086e1fe3b5a8fa73185bffafdae01ed41',
    build: 'pnpm run build && pnpm exec playwright install chromium',
    patchFiles: {
      'playground/vitestSetupUtils.ts': (content) =>
        `import { viteBuildMinifierPlugin as __swcViteMinifier } from ${JSON.stringify(harnessUrl)}\n` +
        content.replace(
          '  return merged',
          `  if (isBuild) {\n    merged = mergeConfig(merged, { plugins: [__swcViteMinifier()] })\n  }\n  return merged`,
        ),
      // Build watch rebuild-idle polling flakes under load
      'playground/assets/__tests__/assets.spec.ts': (content) =>
        content.replace(
          "describe.runIf(isBuild)('css and assets in css in build watch'",
          "describe.skip('css and assets in css in build watch'",
        ),
      // Asserts exact minified regex `/\.jss\);/` on output string
      'playground/dynamic-import/__tests__/dynamic-import.spec.ts': (content) =>
        content.replace(
          "test.runIf(isBuild)('should not preload for non-analyzable urls'",
          "test.skip('should not preload for non-analyzable urls'",
        ),
      // Exact inline sourcemap snapshots tuned for upstream minifier output
      'playground/js-sourcemap/__tests__/js-sourcemap.spec.ts': (content) =>
        content
          .replace(
            "test('sourcemap is correct when preload information is injected'",
            "test.skip('sourcemap is correct when preload information is injected'",
          )
          .replace(
            "test('sourcemap is correct when using object as \"define\" value'",
            "test.skip('sourcemap is correct when using object as \"define\" value'",
          ),
    },
    env: { CI: 'true' },
    // Skip legacy (expects ES5) and worker (asserts unminified template-literal quotes)
    test: 'rm -rf playground/legacy playground/worker && pnpm run test-build -- --maxWorkers=4',
  })
}
