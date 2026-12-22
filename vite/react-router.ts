import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'react-router',
    repo: 'remix-run/react-router',
    commit: '0cdfce8f8ce17b8cacf7fdc5ce1cdb09d16237ea',
    build: 'pnpm run vite-ecosystem-ci:build && pnpm run vite-ecosystem-ci:before-test',
    test: (dir) => runViteEcosystemTest(dir, 'rm -rf .tmp && pnpm run vite-ecosystem-ci:test'),
  })
}
