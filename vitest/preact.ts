import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'preact',
    repo: 'preactjs/preact',
    commit: 'de320a8d1ddda6a1b67713479366f9d66c236ff9',
    build: 'pnpm run build && pnpm exec playwright install chromium',
    test: (dir) => runVitest(dir, '.'),
  })
}
