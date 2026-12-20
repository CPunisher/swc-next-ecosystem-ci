import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'yaml',
    repo: 'eemeli/yaml',
    commit: '528ef30d6ded4bd9f2c3521b670eb2b29d503c5c',
    build: 'git submodule update --init --depth 1 && npm run build',
    test: (dir) => minifyAndTest(dir, 'dist', 'npm test'),
  })
}
