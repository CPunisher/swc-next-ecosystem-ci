import path from 'node:path'
import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'rxjs',
    repo: 'ReactiveX/rxjs',
    commit: 'aa809af2ec0a51475253c9be17aeb42e1206215e',
    build: 'pnpm --filter @rxjs/observable-polyfill build && pnpm --filter rxjs build',
    test: (dir) => runVitest(path.join(dir, 'packages/rxjs'), 'src', 'src'),
  })
}
