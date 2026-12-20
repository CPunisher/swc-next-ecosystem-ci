import { runInRepo } from '../shared.ts'
import { runRsbuildEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'rspress',
    repo: 'web-infra-dev/rspress',
    commit: '614e62a71389a1c321cf9edee2e08c494418b867',
    build: 'pnpm run build && pnpm exec playwright install chromium',
    test: (dir) => runRsbuildEcosystemTest(dir, 'pnpm run test:e2e'),
  })
}
