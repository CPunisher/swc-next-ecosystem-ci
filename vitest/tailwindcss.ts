import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'tailwindcss',
    repo: 'tailwindlabs/tailwindcss',
    commit: '4a74dde2ee972de7f58548ac6f8b626ffc19f002',
    test: (dir) => runVitest(dir, 'packages/tailwindcss/src', 'packages/tailwindcss'),
  })
}
