import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'zod',
    repo: 'colinhacks/zod',
    commit: 'a68a1aee7b3b4c189bac19680dd6f0a1ac9e9e9f',
    install:
      'node -e "const fs=require(\'fs\'),p=JSON.parse(fs.readFileSync(\'package.json\',\'utf8\'));delete p.packageManager;fs.writeFileSync(\'package.json\',JSON.stringify(p,null,2))" && pnpm install --fix-lockfile --ignore-scripts',
    test: (dir) => runVitest(dir, 'packages/zod/src', 'packages/zod'),
  })
}
