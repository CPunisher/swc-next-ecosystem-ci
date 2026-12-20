import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'unocss',
    repo: 'unocss/unocss',
    commit: 'e1d5127b7baac907eca356e74d93418666e82ba1',
    build: 'pnpm run build',
    test: (dir) => runVitest(dir, 'packages-engine'),
  })
}
