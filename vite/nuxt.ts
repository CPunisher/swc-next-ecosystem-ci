import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'nuxt',
    repo: 'nuxt/nuxt',
    commit: '856412d4e12a967680aeb28afc82a61e9d24858f',
    build: 'pnpm run dev:prepare && pnpm run build && pnpm playwright-core install chromium',
    test: (dir) =>
      runViteEcosystemTest(dir, 'pnpm run test:prepare && pnpm vitest run --project fixtures:vite-*'),
  })
}
