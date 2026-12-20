import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'sveltekit',
    repo: 'sveltejs/kit',
    commit: 'f9d091c463882f9df7fe654dcfeb2f533df8d6f1',
    build: 'pnpm playwright install chromium',
    test: (dir) => runViteEcosystemTest(dir, 'pnpm run test:vite-ecosystem-ci'),
  })
}
