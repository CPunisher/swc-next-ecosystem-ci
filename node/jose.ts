import { runInRepo } from '../shared.ts'
import { runWithNodeLoader } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'jose',
    repo: 'panva/jose',
    commit: '58bb92ae61193d83eb6cb7dc4a538b435d9eb822',
    test: (dir) => runWithNodeLoader('npm test', dir, `${dir}/src`),
  })
}
