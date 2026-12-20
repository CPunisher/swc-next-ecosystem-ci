import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'vueuse',
    repo: 'vueuse/vueuse',
    commit: '51bd2047c6eee7338af3f685ee5e8f99d1bf2434',
    test: (dir) => runVitest(dir, 'packages'),
  })
}
