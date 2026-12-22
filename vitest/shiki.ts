import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'shiki',
    repo: 'shikijs/shiki',
    commit: 'b3c860eb33a6c1bd98073b1c0328374935a53a70',
    build: 'pnpm run build',
    test: (dir) => runVitest(dir, 'packages'),
  })
}
