import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'vitepress',
    repo: 'vuejs/vitepress',
    commit: '9ef5c7c7c58a90a8de7db6a799c9e8b8e06c257f',
    build: 'pnpm run build && pnpm playwright install chromium',
    test: (dir) => runViteEcosystemTest(dir, 'pnpm run test'),
  })
}
