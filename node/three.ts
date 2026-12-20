import { runInRepo } from '../shared.ts'
import { runWithNodeLoader } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'three',
    repo: 'mrdoob/three.js',
    commit: 'c36026934aa41caf8c0695de99b643ec4147c81c',
    test: (dir) => runWithNodeLoader('npm run test-unit', dir, `${dir}/src`),
  })
}
