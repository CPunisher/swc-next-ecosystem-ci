import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import type { RsbuildPlugin } from '@rsbuild/core'
import { minify } from '../shared.ts'

const JS_RE = /\.[cm]?js$/

export function rsbuildMinifierPlugin(): RsbuildPlugin {
  return {
    name: 'swc-next-minifier',
    setup(api) {
      const enabledEnvs = new Set<string>()

      api.modifyEnvironmentConfig((config, { name }) => {
        const minifyCfg = config.output.minify
        const jsEnabled =
          minifyCfg !== false && !(typeof minifyCfg === 'object' && minifyCfg.js === false)
        if (jsEnabled) {
          enabledEnvs.add(name)
          config.output.minify =
            typeof minifyCfg === 'object' ? { ...minifyCfg, js: false } : { js: false }
        }
      })

      api.processAssets(
        { stage: 'optimize-size' },
        async ({ assets, sources, compilation, environment }) => {
          if (compilation.options.mode !== 'production' || !enabledEnvs.has(environment.name)) {
            return
          }
          for (const [name, asset] of Object.entries(assets)) {
            if (!JS_RE.test(name)) continue
            const { source, map } = asset.sourceAndMap()
            const code = source.toString()
            const out = await minify(code, name)
            compilation.updateAsset(
              name,
              out.map
                ? new sources.SourceMapSource(out.code, name, out.map as any, code, map as any, true)
                : new sources.RawSource(out.code),
            )
          }
        },
      )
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
