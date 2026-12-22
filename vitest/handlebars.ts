import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'handlebars',
    repo: 'handlebars-lang/handlebars.js',
    commit: '13a7a679910d2adbfe7f6fad61ce8f98426b0378',
    build: 'git submodule update --init --depth 1 && pnpm run build && pnpm exec playwright install chromium',
    test: (dir) => runVitest(dir, 'lib', '--project node --project browser'),
  })
}
