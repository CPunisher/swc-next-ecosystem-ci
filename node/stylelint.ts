import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'stylelint',
    repo: 'stylelint/stylelint',
    commit: 'd9e259a6893b87a282644f3565f73a08111461f6',
    test: (dir) => minifyAndTest(dir, 'lib', 'node scripts/test.mjs'),
  })
}
