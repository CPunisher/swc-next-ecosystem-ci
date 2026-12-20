import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'graphql',
    repo: 'graphql/graphql-js',
    commit: 'a2c082ffab2ac134125420850e8acbaf1c19f828',
    build: 'npm run build:npm',
    test: (dir) => minifyAndTest(dir, 'npmDist', 'npm run testonly'),
  })
}
