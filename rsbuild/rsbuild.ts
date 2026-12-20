import path from 'node:path'
import { exec, runInRepo } from '../shared.ts'
import { patchRsbuildEntry } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'rsbuild',
    repo: 'web-infra-dev/rsbuild',
    commit: '68c168a79ccfa1eb8ce8effaa261ec245afc3cd8',
    build: 'pnpm run build && pnpm --dir e2e exec playwright install chromium',
    test(dir) {
      patchRsbuildEntry(path.join(dir, 'packages/core/dist/index.js'))
      exec('pnpm run e2e', dir)
    },
  })
}
