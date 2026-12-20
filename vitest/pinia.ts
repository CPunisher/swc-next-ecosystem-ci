import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'pinia',
    repo: 'vuejs/pinia',
    commit: 'f2077c78fa8825cb8a6e2e433c25783aedb91395',
    test: (dir) => runVitest(dir, 'packages/pinia/src'),
  })
}
