import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'astro',
    repo: 'withastro/astro',
    commit: 'a41bed2d5dc202a17f3b8766083438bf0ee01e44',
    build: 'pnpm run build:ci',
    patchFiles: {
      // Asserts unmangled local variable name `serverIslandMap = new Map(...)`
      'packages/astro/test/units/build/server-islands.test.ts': (content) =>
        content
          .replace(
            "it('builds successfully when server:defer is only used in prerendered pages'",
            "it.skip('builds successfully when server:defer is only used in prerendered pages'",
          )
          .replace(
            "it('replaces server island placeholders even when quote style changes in generated chunks'",
            "it.skip('replaces server island placeholders even when quote style changes in generated chunks'",
          ),
    },
    // Skip cli.test.ts (`astro check` spawns tsc and can hang)
    test: (dir) =>
      runViteEcosystemTest(dir, 'rm -f packages/astro/test/cli.test.ts && pnpm run test:vite-ci'),
  })
}
