import fs from 'node:fs'
import path from 'node:path'
import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'chartjs',
    repo: 'chartjs/Chart.js',
    commit: 'd782e20da05b1caccb3038f8a537f16cb7400ee9',
    build: 'pnpm exec playwright install chromium',
    test: (dir) => {
      // Snapshots unmangled internal function names like `[Function _getLabelForValue]`
      fs.rmSync(path.join(dir, 'test/specs/core.config.spec.js'), { force: true })
      runVitest(dir, 'src', '--project unit --project chromium --browser.headless')
    },
  })
}
