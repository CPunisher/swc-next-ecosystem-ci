import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'ajv',
    repo: 'ajv-validator/ajv',
    commit: 'f177fe323420ccb23e1a79445fd470cbf80aee7c',
    build:
      'git submodule update --init --depth 1 && npm run build && npm run json-tests && rm -rf node_modules/ajv && ln -s .. node_modules/ajv',
    test: (dir) =>
      minifyAndTest(
        dir,
        'dist',
        'npx cross-env TS_NODE_PROJECT=spec/tsconfig.json mocha -r ts-node/register/transpile-only "spec/**/*.spec.{ts,js}" -R dot',
      ),
  })
}
