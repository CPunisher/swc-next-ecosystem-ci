import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'svelte',
    repo: 'sveltejs/svelte',
    commit: '21200497dad776658ca1c268288f1adeff59d893',
    build: 'pnpm playwright install chromium',
    // Skip `inspect*` tests that assert unmangled function names in stack traces
    test: (dir) => runVitest(dir, 'packages/svelte/src', '-t "^(?!.*\\binspect)"'),
  })
}
