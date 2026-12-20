import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'xstate',
    repo: 'statelyai/xstate',
    commit: '0ed06b2dd3dfeb268892ce16b0066a81cab587ee',
    test: (dir) => runVitest(dir, 'packages/core/src'),
  })
}
