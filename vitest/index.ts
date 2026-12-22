import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Plugin } from 'vite'
import { exec, minify, shouldMinify } from '../shared.ts'

export function vitestMinifierPlugin(rootDir?: string): Plugin {
  return {
    name: 'swc-next-minifier',
    enforce: 'post',
    async transform(code, id) {
      if (!shouldMinify(id, rootDir)) return null
      const out = await minify(code, id)
      return { code: out.code, map: (out.map as any) ?? null }
    },
  }
}

export function runVitest(dir: string, srcDir: string, extraArgs = '') {
  const existing = [
    'vitest.config.ts',
    'vitest.config.mts',
    'vitest.config.js',
    'vitest.config.mjs',
    'vite.config.ts',
    'vite.config.mts',
    'vite.config.js',
    'vite.config.mjs',
  ].find((f) => fs.existsSync(path.join(dir, f)))

  const harnessUrl = pathToFileURL(path.resolve(import.meta.dirname, 'index.ts')).href
  const loadBase = existing
    ? `const m = await import(${JSON.stringify(pathToFileURL(path.join(dir, existing)).href)});
const raw = m.default ?? m;
const base = typeof raw === 'function' ? await raw({ mode: 'test', command: 'serve' }) : raw;`
    : `const base = {};`

  const configPath = path.join(dir, '.swc-vitest.config.mjs')
  fs.writeFileSync(
    configPath,
    `import { vitestMinifierPlugin } from ${JSON.stringify(harnessUrl)};
${loadBase}
export default {
  ...base,
  plugins: [...(base.plugins ?? []), vitestMinifierPlugin(${JSON.stringify(path.resolve(dir, srcDir))})],
};
`,
  )
  const vitestBin = fs.existsSync(path.join(dir, 'pnpm-lock.yaml'))
    ? 'pnpm exec vitest run'
    : 'npx vitest run'
  exec(`${vitestBin} --config ${JSON.stringify(configPath)} ${extraArgs}`.trim(), dir)
}
