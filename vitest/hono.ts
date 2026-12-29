import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'hono',
    repo: 'honojs/hono',
    commit: 'd21b2d8711dc2f88e45d86bf0fdbc0d910288965',
    build: 'pnpm run build',
    patchFiles: {
      // Asserts unmangled function name in Function.prototype.toString()
      'src/client/client.test.ts': (content) =>
        content.replace(
          "it('Returns a function source with function.toString'",
          "it.skip('Returns a function source with function.toString'",
        ),
    },
    test: (dir) => runVitest(dir, 'src', '--exclude build/jsx-types.test.ts --testTimeout 30000'),
  })
}
