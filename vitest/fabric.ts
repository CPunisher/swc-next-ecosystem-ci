import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'fabric',
    repo: 'fabricjs/fabric.js',
    commit: '7d30457d8d44b27808f4d15037ec0d6f269532f9',
    build: 'pnpm exec playwright install chromium',
    test: (dir) => runVitest(dir, 'packages', '--project unit-chromium'),
  })
}
