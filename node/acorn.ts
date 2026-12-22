import path from 'node:path'
import { exec, runInRepo } from '../shared.ts'
import { minifyDir } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'acorn',
    repo: 'acornjs/acorn',
    commit: '9e3a9ebf2e4d94bb74dc8fcbd3804654c59c85a8',
    build: 'npm run build',
    test: async (dir) => {
      await minifyDir(path.join(dir, 'acorn/dist'))
      await minifyDir(path.join(dir, 'acorn-loose/dist'))
      await minifyDir(path.join(dir, 'acorn-walk/dist'))
      exec('node test/run.js && node bin/run_test262.js', dir)
    },
  })
}
