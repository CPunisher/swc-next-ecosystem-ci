import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'vike',
    repo: 'vikejs/vike',
    commit: 'e1f51bbd2963f8b5b5b5fd5ac1a6b0e7e5713312',
    build: 'pnpm run build && pnpm playwright install chromium',
    test: (dir) => runViteEcosystemTest(dir, 'pnpm run test:e2e'),
  })
}
