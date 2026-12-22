import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Plugin } from 'vite'
import { exec, minify } from '../shared.ts'

const JS_RE = /\.[cm]?js$/

export function viteBuildMinifierPlugin(): Plugin {
  const enabledEnvs = new Set<string>()
  return {
    name: 'swc-next-minifier',
    enforce: 'post',
    configEnvironment(name, envConfig) {
      if (
        envConfig.build?.minify === false ||
        (envConfig.build?.minify === undefined &&
          (envConfig.consumer === 'server' || Boolean(envConfig.build?.ssr)))
      ) {
        return
      }
      enabledEnvs.add(name)
      return {
        build: {
          minify: false,
          ...(envConfig.build?.cssMinify === undefined ? { cssMinify: true } : {}),
          ...(!Array.isArray(envConfig.build?.rolldownOptions?.output)
            ? { rolldownOptions: { output: { minify: false } } }
            : {}),
        },
      }
    },
    async renderChunk(code, chunk) {
      const envName = (this as { environment?: { name?: string } }).environment?.name
      if ((envName && !enabledEnvs.has(envName)) || !JS_RE.test(chunk.fileName)) return null
      const out = await minify(code, chunk.fileName)
      return { code: out.code, map: (out.map as any) ?? null }
    },
  }
}

export function runViteEcosystemTest(dir: string, cmd: string) {
  const harnessUrl = pathToFileURL(path.resolve(import.meta.dirname, 'index.ts')).href
  const viteFiles = fs.globSync('node_modules/{.pnpm/vite@*/node_modules/,}vite/dist/node/index.js', {
    cwd: dir,
  })

  for (const rel of viteFiles) {
    const entry = fs.realpathSync.native(path.join(dir, rel))
    const orig = path.join(path.dirname(entry), '_index.js')
    if (!fs.existsSync(orig)) {
      fs.renameSync(entry, orig)
      fs.writeFileSync(
        entry,
        `export * from './_index.js'
import * as vite from './_index.js'
import { viteBuildMinifierPlugin } from ${JSON.stringify(harnessUrl)}
const wrap = (cfg = {}) => vite.mergeConfig(cfg, { plugins: [viteBuildMinifierPlugin()] })
export const build = (cfg) => vite.build(wrap(cfg))
export const createBuilder = vite.createBuilder && ((cfg, env) => vite.createBuilder(wrap(cfg), env))
`,
      )
    }

    const cli = path.join(path.dirname(entry), 'cli.js')
    if (fs.existsSync(cli)) {
      const cliCode = fs.readFileSync(cli, 'utf-8')
      if (!cliCode.includes('__swcViteCli')) {
        fs.writeFileSync(
          cli,
          `import { build as __swcBuild, createBuilder as __swcCreateBuilder } from './index.js'\n// __swcViteCli\n` +
            cliCode
              .replace(/\bawait createBuilder\(/g, 'await __swcCreateBuilder(')
              .replace(/\bawait build\(/g, 'await __swcBuild('),
        )
      }
    }
  }

  exec(cmd, dir)
}
