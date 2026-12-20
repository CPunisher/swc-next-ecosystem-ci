import module from 'node:module'
import { fileURLToPath } from 'node:url'
import { loadMinifier, shouldMinify } from '../shared.ts'

const minifySync = await loadMinifier()
const rootDir = process.env.SWC_MINIFY_ROOT

module.registerHooks({
  load(url, context, nextLoad) {
    const result = nextLoad(url, context)
    if (!url.startsWith('file://') || !result.source) return result

    const format = result.format
    if (
      format !== 'module' &&
      format !== 'commonjs' &&
      format !== 'module-typescript' &&
      format !== 'commonjs-typescript'
    ) {
      return result
    }

    const filePath = fileURLToPath(url)
    if (!shouldMinify(filePath, rootDir)) return result

    let code =
      typeof result.source === 'string'
        ? result.source
        : new TextDecoder().decode(result.source)

    let nextFormat = format
    if (format === 'module-typescript' || format === 'commonjs-typescript') {
      code = module.stripTypeScriptTypes(code, { mode: 'strip' })
      nextFormat = format === 'module-typescript' ? 'module' : 'commonjs'
    }

    const out = minifySync(code, {
      filename: filePath,
      sourceMap: false,
      target: 'es2022',
      comments: 'none',
      minifier: { compress: true, mangle: true },
      generator: { minify: true },
    })

    return { ...result, format: nextFormat, source: out.code }
  },
})
