import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'mermaid',
    repo: 'mermaid-js/mermaid',
    commit: 'bee40e8415847e552030c218b8bf0c6698320299',
    test: (dir) =>
      runVitest(
        dir,
        'packages',
        '--project workspace packages/mermaid packages/core packages/shared packages/layout-elk packages/layout-grid packages/layout-tidy-tree packages/diagram-flowchart packages/diagram-sequence packages/diagram-class packages/diagram-state packages/diagram-er packages/diagram-gantt packages/diagram-c4 packages/diagram-mindmap packages/diagram-gitgraph',
      ),
  })
}
