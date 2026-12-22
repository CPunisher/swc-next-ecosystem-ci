import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'trpc',
    repo: 'trpc/trpc',
    commit: 'cc244082da130563811707d8d3bd0bbfef1c99dd',
    test: (dir) => runVitest(dir, 'packages', 'packages/tests/server'),
  })
}
