import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'vue',
    repo: 'vuejs/core',
    commit: 'f6d7e14af7f5c581dff512dc510a6b3be4de25fa',
    build: 'node scripts/build.js vue -f global -d && pnpm exec playwright install chromium',
    test: (dir) => runVitest(dir, 'packages'),
  })
}
