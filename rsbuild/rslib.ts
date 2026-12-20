import { runInRepo } from '../shared.ts'
import { runRsbuildEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'rslib',
    repo: 'web-infra-dev/rslib',
    commit: 'b9b68d082bbc27762fd7adc3326b56a606299bb9',
    build: 'pnpm run build',
    test: (dir) => runRsbuildEcosystemTest(dir, 'pnpm run test:e2e'),
  })
}
