import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'terser',
    repo: 'terser/terser',
    commit: 'bd270d079070403e398df8a3b6652de0ed4dcc20',
    test: (dir) => minifyAndTest(dir, 'lib', 'node test/compress.js && npx mocha test/mocha'),
  })
}
