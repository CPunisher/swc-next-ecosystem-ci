import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'waku',
    repo: 'wakujs/waku',
    commit: 'faa0c5a4557f0976b37259e3bb6db797153bd655',
    build: 'pnpm run compile && pnpm exec playwright install chromium',
    test: (dir) =>
      runViteEcosystemTest(
        dir,
        'pnpm exec playwright test --project=chromium-prd --grep-invert "yarn monorepo"',
      ),
  })
}
