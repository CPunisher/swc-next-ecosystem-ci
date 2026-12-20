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
    // Skip tests asserting exact unminified output strings, unmangled class/fn names, or plugin list snapshots
    test: `npx mocha test/function/index.js --invert --grep "class-name-conflict|default-exports-of-anonymous-class|default-named-class-in-cycle|unused-anonymous-default-classes|system-export-.*names|cycles-export-star|cycles-default-anonymous-function-hoisted|bundle-facade-order|emit-chunk-hash|function-use-strict-directive-removed|invalid-ignore-list-function|invalid-transform-source-function|member-expression-assignment-in-function|namespace-reassign-import-fails|namespace-update-import-fails|nested-async-statements|options-async-hook|options-hook|sourcemap-.*generatebundle|sourcemap-scopes-editor-auto|transform-without-code|tree-shake-variable-declarations-2|validate-output|resolve-dynamic-import-relative-composite-id"`,
  })
}
