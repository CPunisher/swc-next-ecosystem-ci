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
      // Upstream 10ms sleep races with localhost request delivery on 4-core CI runners, causing `while (!aborted)` to hang forever
      'runtime-tests/node/index.test.ts': (content) =>
        content
          .replace('let aborted = false', 'let aborted = false, started = false')
          .replace('aborted = false\n  })', 'aborted = false; started = false\n  })')
          .replace('stream.onAbort(() => {', 'started = true; stream.onAbort(() => {')
          .replace(
            'await new Promise((resolve) => setTimeout(resolve, 10))',
            'while (!started) await new Promise((resolve) => setTimeout(resolve, 5))',
          ),
    },
    test: (dir) => runVitest(dir, 'src', '--exclude build/jsx-types.test.ts'),
  })
}
