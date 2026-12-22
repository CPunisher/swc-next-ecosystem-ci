import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'nunjucks',
    repo: 'mozilla/nunjucks',
    commit: 'a3e90a92a1e38217bd9631f4cf60b010780d41a7',
    test: (dir) =>
      minifyAndTest(dir, 'nunjucks/src', 'NODE_PATH=tests/test-node-pkgs npx mocha -R dot tests'),
  })
}
