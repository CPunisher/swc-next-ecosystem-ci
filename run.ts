import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const GROUPS = ['rollup', 'rsbuild', 'webpack', 'vite', 'vitest', 'node'] as const
const HARNESS_FILES = new Set(['index.ts', 'loader.ts'])

interface SuiteEntry {
  group: string
  name: string
  file: string
}

const suites: SuiteEntry[] = []
for (const group of GROUPS) {
  const dir = path.resolve(import.meta.dirname, group)
  for (const file of fs.readdirSync(dir).sort()) {
    if (!file.endsWith('.ts') || HARNESS_FILES.has(file)) continue
    suites.push({ group, name: file.slice(0, -3), file: path.join(dir, file) })
  }
}

const args = process.argv.slice(2)
if (args.length === 0 || args.includes('--list') || args.includes('-h')) {
  console.log('Usage: pnpm test <suite | group | all>\n')
  for (const group of GROUPS) {
    const names = suites.filter((s) => s.group === group).map((s) => s.name)
    console.log(`  ${group.padEnd(8)} ${names.join(', ')}`)
  }
  process.exit(0)
}

const selected: SuiteEntry[] = args.includes('all')
  ? suites
  : args.flatMap((arg) => {
      const byName = suites.find((s) => s.name === arg || `${s.group}/${s.name}` === arg)
      if (byName) return [byName]
      const byGroup = suites.filter((s) => s.group === arg)
      if (byGroup.length > 0) return byGroup
      throw new Error(`Unknown suite or group: ${arg}`)
    })

for (const suite of selected) {
  console.log(`\n========== ${suite.group}/${suite.name} ==========`)
  const mod = (await import(pathToFileURL(suite.file).href)) as { test: () => Promise<void> }
  await mod.test()
}
