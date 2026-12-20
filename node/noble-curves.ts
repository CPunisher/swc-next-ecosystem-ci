import { runInRepo } from '../shared.ts'
import { runWithNodeLoader } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'noble-curves',
    repo: 'paulmillr/noble-curves',
    commit: 'e42fb67255ac0bccfa051276b9b7c00e9bfa7037',
    build: 'git submodule update --init --depth 1 && npm run build',
    test: (dir) => runWithNodeLoader('npm test', dir),
  })
}
