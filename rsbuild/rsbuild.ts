import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInRepo } from '../shared.ts'

const harnessUrl = pathToFileURL(path.resolve(import.meta.dirname, 'index.ts')).href

export async function test() {
  await runInRepo({
    name: 'rsbuild',
    repo: 'web-infra-dev/rsbuild',
    commit: '68c168a79ccfa1eb8ce8effaa261ec245afc3cd8',
    build: 'pnpm run build && pnpm --dir e2e exec playwright install chromium',
    patchFiles: {
      'e2e/helper/jsApi.ts': (content) =>
        `import { rsbuildMinifierPlugin as __swcRsbuildMinifier } from ${JSON.stringify(harnessUrl)};\n` +
        content.replace(
          '  return mergedConfig;',
          `  mergedConfig.plugins = [...(mergedConfig.plugins ?? []), __swcRsbuildMinifier()];\n  return mergedConfig;`,
        ),
    },
    test: 'pnpm run e2e',
  })
}
