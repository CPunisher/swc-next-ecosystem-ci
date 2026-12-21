import path from 'node:path'
import { exec, runInRepo } from '../shared.ts'
import { patchRsbuildEntry } from './index.ts'

const SKIPPED_CASES = [
  // Harness targets es2022; these check downgraded browserslist / ES2015 syntax
  'browserslist/baseline-query',
  'browserslist/extends-browserslist',
  'browserslist/package-config-array',
  'browserslist/package-config-object',
  'browserslist/package-config-string',
  'module-federation/v1-basic',
  'module-federation/v2-basic',
  'plugin-svelte/transpile',
  'plugin-vue/sfc-in-node-modules',
  'source/source-include',
  'source/source-include-dependency',
  // Harness uses fixed minify options (no LICENSE.txt extraction, dropConsole, ascii charset, or dev minify)
  'manifest/filter',
  'optimization/js-minify-always',
  'optimization/js-minify-options-array',
  'output/charset',
  'output/legal-comments',
  'performance/remove-console',
  'performance/resource-hints-prefetch',
  // Unminified output / snapshot / JSX-preserve assertions
  'environments/import-meta-env-ssr',
  'plugin-react/jsx-runtime-preserve',
  'plugin-react/react-compiler',
  'print-file-size/diff',
  'source-map/extract',
  'source-map/multi-environments',
  'syntax-ts/const-enum',
]

export async function test() {
  await runInRepo({
    name: 'rsbuild',
    repo: 'web-infra-dev/rsbuild',
    commit: '68c168a79ccfa1eb8ce8effaa261ec245afc3cd8',
    build: 'pnpm run build && pnpm --dir e2e exec playwright install chromium',
    test(dir) {
      patchRsbuildEntry(path.join(dir, 'packages/core/dist/index.js'))
      const rmTargets = SKIPPED_CASES.map((c) => `e2e/cases/${c}`).join(' ')
      exec(`rm -rf ${rmTargets} && pnpm run e2e`, dir)
    },
  })
}
