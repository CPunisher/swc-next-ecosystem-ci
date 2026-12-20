import { runInRepo } from '../shared.ts'
import { runWithNodeLoader } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'graphql',
    repo: 'graphql/graphql-js',
    commit: 'a2c082ffab2ac134125420850e8acbaf1c19f828',
    patchFiles: {
      // Asserts unmangled internal function name `detectInputObjectNonFiniteValues` in stack trace
      'src/type/__tests__/validation-test.ts': (content) =>
        content.replace(
          "it('checks each shared unbreakable OneOf subgraph once'",
          "it.skip('checks each shared unbreakable OneOf subgraph once'",
        ),
    },
    test: (dir) => runWithNodeLoader('npm run testonly', dir, `${dir}/src`),
  })
}
