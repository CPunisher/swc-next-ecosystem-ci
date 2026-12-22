import { runInRepo } from '../shared.ts'
import { runVitest } from './index.ts'

export async function test() {
  await runInRepo({
    name: 'leaflet',
    repo: 'Leaflet/Leaflet',
    commit: '2b1941b00dd1418ee941fbcbd961cd5e87536777',
    build: 'npx playwright install chromium',
    test: (dir) => runVitest(dir, 'src'),
  })
}
