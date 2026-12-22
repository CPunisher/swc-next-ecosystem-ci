import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'nuxt',
    repo: 'nuxt/nuxt',
    commit: '994c1a87e67f6da5ad64361e3e3eac40b975cfdc',
    build: 'pnpm run dev:prepare && TURBO_ENV_MODE=loose pnpm run build && pnpm playwright-core install chromium',
    test: (dir) =>
      runViteEcosystemTest(
        dir,
        'rm -f test/worker-assets.test.ts && pnpm run test:prepare && pnpm vitest run --project fixtures:vite-built-default-manifest-on',
      ),
  })
}
