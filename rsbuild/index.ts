import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import type { RsbuildPlugin } from '@rsbuild/core'
import { exec, minify } from '../shared.ts'

const JS_RE = /\.[cm]?js$/

export function rsbuildMinifierPlugin(): RsbuildPlugin {
  return {
    name: 'swc-next-minifier',
    setup(api) {
      api.modifyRsbuildConfig((config) => {
        config.output ??= {}
        if (config.output.minify !== false) {
          config.output.minify =
            typeof config.output.minify === 'object'
              ? { ...config.output.minify, js: false }
              : { js: false }
        }
      })

      api.processAssets({ stage: 'optimize-size' }, async ({ assets, sources, compilation }) => {
        if (compilation.options.mode !== 'production') return
        for (const [name, asset] of Object.entries(assets)) {
          if (!JS_RE.test(name)) continue
          const code = asset.source().toString()
          const out = await minify(code, name)
          compilation.updateAsset(
            name,
            out.map
              ? new sources.SourceMapSource(out.code, name, out.map as any)
              : new sources.RawSource(out.code),
          )
        }
      })
    },
  }
}

export function patchRsbuildEntry(entryPath: string) {
  const harnessUrl = pathToFileURL(path.resolve(import.meta.dirname, 'index.ts')).href
  const entry = fs.realpathSync.native(entryPath)
  const orig = path.join(path.dirname(entry), '_index.js')
  if (fs.existsSync(orig)) return

  fs.renameSync(entry, orig)
  fs.writeFileSync(
    entry,
    `export * from './_index.js'
import { createRsbuild as _createRsbuild } from './_index.js'
import { rsbuildMinifierPlugin } from ${JSON.stringify(harnessUrl)}
export async function createRsbuild(options = {}) {
  const instance = await _createRsbuild(options)
  instance.addPlugins([rsbuildMinifierPlugin()])
  return instance
}
`,
  )
}

export function runRsbuildEcosystemTest(dir: string, cmd: string) {
  const entries = fs.globSync(
    'node_modules/{.pnpm/@rsbuild+core@*/node_modules/,}@rsbuild/core/dist/index.js',
    { cwd: dir },
  )
  for (const rel of entries) {
    patchRsbuildEntry(path.join(dir, rel))
  }
  exec(cmd, dir)
}
