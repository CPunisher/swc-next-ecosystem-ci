import { runInRepo } from '../shared.ts'
import { minifyAndTest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'undici',
    repo: 'nodejs/undici',
    commit: '3f77db5273662f2e50796c5cb58f8352e2d8ad98',
    build: 'npm run generate-pem',
    test: (dir) =>
      minifyAndTest(
        dir,
        'lib',
        'rm -f test/fetch/bundle.js && npm run test:unit && npm run test:fetch && npm run test:websocket',
      ),
  })
}
