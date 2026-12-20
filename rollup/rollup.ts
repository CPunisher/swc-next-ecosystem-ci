import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInRepo } from '../shared.ts'

const harnessUrl = pathToFileURL(path.resolve(import.meta.dirname, 'index.ts')).href

export async function test() {
  await runInRepo({
    name: 'rollup',
    repo: 'rollup/rollup',
    commit: '5a2f0ed4a4108c4faf67ffcdb74b4216823d92b3',
    build: 'npm run build:quick',
    patchFiles: {
      'test/function/index.js': (content) =>
        `const __swcPluginPromise = import(${JSON.stringify(harnessUrl)}).then(m => m.rollupMinifierPlugin());\n` +
        content.replace(
          '\t\t\t\t\t\tplugins\n\t\t\t\t\t})',
          '\t\t\t\t\t\tplugins: [plugins, await __swcPluginPromise].flat().filter(Boolean)\n\t\t\t\t\t})',
        ),
    },
    test: 'npx mocha test/function/index.js',
  })
}
