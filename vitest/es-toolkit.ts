import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'es-toolkit',
    repo: 'toss/es-toolkit',
    commit: '84ae12b596ffd2460eddc4f9691fa4cb44d886e2',
    test: (dir) => runVitest(dir, 'src'),
  })
}
