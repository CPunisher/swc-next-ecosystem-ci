import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'marked',
    repo: 'markedjs/marked',
    commit: '2b6b2f7ff9939394ec797957dce906bc580f54ce',
    build: 'npm run build',
    test: (dir) => minifyAndTest(dir, 'lib', 'npm run test:unit'),
  })
}
