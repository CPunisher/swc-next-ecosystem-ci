import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'eslint',
    repo: 'eslint/eslint',
    commit: '5fb4d4699113c06cd1e8b352afba3c89690fdea2',
    test: (dir) =>
      minifyAndTest(
        dir,
        'lib',
        'npx mocha --invert --grep "RuleTester error locations|no-invalid-this" "tests/lib/**/*.js"',
      ),
  })
}
