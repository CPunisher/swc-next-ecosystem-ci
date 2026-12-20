import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'zod',
    repo: 'colinhacks/zod',
    commit: 'a68a1aee7b3b4c189bac19680dd6f0a1ac9e9e9f',
    test: (dir) => runVitest(dir, 'packages/zod/src'),
  })
}
