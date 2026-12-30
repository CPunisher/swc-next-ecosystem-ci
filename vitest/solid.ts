import path from 'node:path'
import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'solid',
    repo: 'solidjs/solid',
    commit: '889e7688cbae28a597a95d9af3a2a401ceab481c',
    build:
      'pnpm --dir packages/signals build && pnpm --dir packages/solid build && pnpm --dir packages/solid types && pnpm --dir packages/web build && pnpm --dir packages/web types && pnpm --dir packages/universal build',
    test: (dir) => runVitest(path.join(dir, 'packages/solid'), 'src'),
  })
}
