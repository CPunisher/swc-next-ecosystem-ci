import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'tanstack-start',
    repo: 'TanStack/router',
    commit: 'b9aa71ed5e3205c4c0dbc2a0a9ffc84462a75cc9',
    build: 'pnpm run vite-ecosystem-ci:build && pnpm run vite-ecosystem-ci:before-test',
    test: (dir) => runViteEcosystemTest(dir, 'pnpm run vite-ecosystem-ci:test'),
  })
}
