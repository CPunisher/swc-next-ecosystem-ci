import fs from 'node:fs'
import path from 'node:path'
import { exec, minify, SWC_MINIFIER_PATH } from '../shared.ts'

const JS_RE = /\.[cm]?js$/

export function runWithNodeLoader(cmd: string, dir: string, rootDir = dir) {
  const loaderPath = path.resolve(import.meta.dirname, 'loader.ts')
  const prev = process.env.NODE_OPTIONS ? `${process.env.NODE_OPTIONS} ` : ''
  exec(cmd, dir, {
    NODE_OPTIONS: `${prev}--import ${loaderPath}`,
    SWC_MINIFY_ROOT: path.resolve(rootDir),
    SWC_MINIFIER_PATH,
  })
}

export async function minifyDir(dir: string): Promise<void> {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '__tests__' && entry.name !== '__mocks__') {
        await minifyDir(full)
      }
    } else if (JS_RE.test(entry.name)) {
      const out = await minify(fs.readFileSync(full, 'utf-8'), full, false)
      fs.writeFileSync(full, out.code)
    }
  }
}

export async function minifyAndTest(dir: string, distRelDir: string, testCmd: string) {
  await minifyDir(path.join(dir, distRelDir))
  exec(testCmd, dir)
}
