import { runInRepo } from '../shared.ts'
import { runWithNodeLoader } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'noble-hashes',
    repo: 'paulmillr/noble-hashes',
    commit: '65c54f2bd35363e33e6a36676b3e38e31384548d',
    build: 'git submodule update --init --depth 1 && npm run build',
    test: (dir) => runWithNodeLoader('npm test', dir),
  })
}
