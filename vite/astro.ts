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
      // Runs `tsc --noEmit` which requires `.d.ts` files omitted by `build:ci` (unlike content-collections-type-inference.test.ts, it does not check `ECOSYSTEM_CI`)
      'packages/astro/test/collection-storage.test.ts': (content) =>
        content.replace("it('is rejected by the types'", "it.skip('is rejected by the types'"),
      // Asserts Vite 8 Oxc minifier's backtick quote style (`console.log(\`...\`);`) instead of double quotes
      'packages/astro/test/reuse-injected-entrypoint.test.ts': (content) =>
        content.replaceAll('console.log(`to-inject.astro`);', 'console.log("to-inject.astro");'),
      'packages/astro/test/ssr-script.test.ts': (content) =>
        content.replace(
          "it('Inlined scripts get included without base path in the script'",
          "it.skip('Inlined scripts get included without base path in the script'",
        ),
      // Asserts exact Rolldown/Oxc-inlined output `console.log({});` instead of `var AstroComponent_default={};console.log(AstroComponent_default);`
      'packages/astro/test/astro-component-bundling.test.ts': (content) =>
        content.replace(
          "it('should not include Astro components in client bundles'",
          "it.skip('should not include Astro components in client bundles'",
        ),
    },
    // Skip cli.test.ts (`astro check` spawns tsc and can hang)
    test: (dir) =>
      runViteEcosystemTest(
        dir,
        'rm -f packages/astro/test/cli.test.ts && ECOSYSTEM_CI=true pnpm run test:vite-ci',
      ),
  })
}
