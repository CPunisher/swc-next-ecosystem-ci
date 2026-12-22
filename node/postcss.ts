import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'postcss',
    repo: 'postcss/postcss',
    commit: '15825c9ff059a0564aeddcd691a677a643ca87e9',
    test: (dir) => minifyAndTest(dir, 'lib', 'pnpm unit'),
  })
}
