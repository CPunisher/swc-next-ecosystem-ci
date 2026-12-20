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
      'playground/vitestSetup.ts': (content) =>
        `import { viteBuildMinifierPlugin as __swcViteMinifier } from ${JSON.stringify(harnessUrl)}\n` +
        content
          .replace(
            'await build(mergeConfig(',
            `await build(mergeConfig({ build: { minify: false }, plugins: [__swcViteMinifier()] }, mergeConfig(`,
          )
          .replace(
            /await build\(mergeConfig\(\{ build: \{ minify: false \}, plugins: \[__swcViteMinifier\(\)\] \}, mergeConfig\(([^)]+)\)\)/,
            (m) => `${m})`,
          ),
    },
    test: 'pnpm run test-build',
  })
}
