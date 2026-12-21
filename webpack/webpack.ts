import { runInRepo } from '../shared.ts'
import { SWC_MINIFIER_URL, webpackJsMinifySource } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'webpack',
    repo: 'webpack/webpack',
    commit: '1f17a54f0ff4003b1782d49e84977478c9a1b28c',
    install: 'npm install --legacy-peer-deps --ignore-scripts',
    patchFiles: {
      'lib/javascript/jsMinify.js': () => webpackJsMinifySource(),
    },
    env: { SWC_MINIFIER_URL },
    // Skip css-loader & parsing/syntax cases failing on upstream ajv/dist/compile/codegen peer mismatch
    test: `node --expose-gc --max-old-space-size=4096 --experimental-vm-modules node_modules/jest-cli/bin/jest test/TestCasesProduction.longtest.js -t "^(?!.*(loaders css-loader|parsing syntax))"`,
  })
}
