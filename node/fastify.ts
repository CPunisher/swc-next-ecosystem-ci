import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'fastify',
    repo: 'fastify/fastify',
    commit: '780cf49b660e916baa11987846d081b24f49f24f',
    test: (dir) => minifyAndTest(dir, 'lib', 'npx borp'),
  })
}
