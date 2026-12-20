import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'astro',
    repo: 'withastro/astro',
    commit: 'a41bed2d5dc202a17f3b8766083438bf0ee01e44',
    build: 'pnpm run build:ci',
    test: (dir) => runViteEcosystemTest(dir, 'pnpm run test:vite-ci'),
  })
}
