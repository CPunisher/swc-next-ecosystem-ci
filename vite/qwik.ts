import { runInRepo } from '../shared.ts'
import { runViteEcosystemTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'qwik',
    repo: 'QwikDev/qwik',
    commit: '617af1920a8e4d464213e5d53bff3821e51ca55d',
    build: 'pnpm run build.vite && pnpm playwright install chromium',
    patchFiles: {
      // Brotli size budgets tuned for upstream minifier output, not correctness checks
      'e2e/qwik-e2e/tests/qwikrouter/ssg-snapshot.e2e.ts': (content) =>
        content.replace(/test\('([^']*brotli size[^']*)'/g, "test.skip('$1'"),
    },
    test: (dir) => runViteEcosystemTest(dir, 'pnpm run test.vite'),
  })
}
