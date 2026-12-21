import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'svelte',
    repo: 'sveltejs/svelte',
    commit: '21200497dad776658ca1c268288f1adeff59d893',
    build: 'pnpm playwright install chromium',
    // Skip `inspect*` (unmangled stack traces) and 3 `bind_this` tests hitting Vite's ssrTransform scope bug
    test: (dir) =>
      runVitest(
        dir,
        'packages/svelte/src',
        '-t "^(?!.*(\\binspect|bind-this-raw|component-nested-deep|ondestroy-before-cleanup))"',
      ),
  })
}
