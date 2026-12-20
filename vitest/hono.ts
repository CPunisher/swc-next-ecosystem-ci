import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'hono',
    repo: 'honojs/hono',
    commit: 'd21b2d8711dc2f88e45d86bf0fdbc0d910288965',
    build: 'pnpm run build',
    test: (dir) => runVitest(dir, 'src'),
  })
}
