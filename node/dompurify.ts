import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'dompurify',
    repo: 'cure53/DOMPurify',
    commit: '49bbcf35ff928a17dff89499b2e190419a021720',
    build: 'npm run build && npx playwright install chromium',
    test: (dir) => minifyAndTest(dir, 'dist', 'npm test'),
  })
}
