import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'mdx',
    repo: 'mdx-js/mdx',
    commit: '7e8a933e80b26c2db08f9035f0e9a66d91e52ae6',
    build: 'npx tsc --build',
    test: (dir) =>
      minifyAndTest(
        dir,
        'packages/mdx/lib',
        'npm --workspace=@mdx-js/mdx run test-api',
      ),
  })
}
