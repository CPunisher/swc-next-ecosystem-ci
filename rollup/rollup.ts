import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInRepo } from '../shared.ts'

const harnessUrl = pathToFileURL(path.resolve(import.meta.dirname, 'index.ts')).href

export async function test() {
  await runInRepo({
    name: 'rollup',
    repo: 'rollup/rollup',
    commit: '5a2f0ed4a4108c4faf67ffcdb74b4216823d92b3',
    build: 'npm run build',
    patchFiles: {
      'test/function/index.js': (content) =>
        `const __swcPluginPromise = import(${JSON.stringify(harnessUrl)}).then(m => m.rollupMinifierPlugin());\n` +
        content.replace(
          'await rollup.rollup({',
          'await rollup.rollup({\n\t\t\tplugins: [await __swcPluginPromise],',
        ),
    },
    test: 'npx mocha test/function/index.js',
  })
}
