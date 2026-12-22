import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'mermaid',
    repo: 'mermaid-js/mermaid',
    commit: 'bee40e8415847e552030c218b8bf0c6698320299',
    test: (dir) => runVitest(dir, 'packages/mermaid/src', '--project workspace'),
  })
}
