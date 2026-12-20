import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'valibot',
    repo: 'fabian-hiller/valibot',
    commit: '96e0fac9b3c42906cd5b69c192bff4eaeee21116',
    test: (dir) => runVitest(dir, 'library/src'),
  })
}
