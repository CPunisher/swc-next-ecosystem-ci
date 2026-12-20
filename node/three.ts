import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'three',
    repo: 'mrdoob/three.js',
    commit: 'c36026934aa41caf8c0695de99b643ec4147c81c',
    test: (dir) => minifyAndTest(dir, 'src', 'npm run test-unit'),
  })
}
