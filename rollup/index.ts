import type { Plugin } from 'rollup'
import { minify } from '../shared.ts'

const JS_RE = /\.[cm]?js$/

export function rollupMinifierPlugin(): Plugin {
  return {
    name: 'swc-next-minifier',
    async renderChunk(code, chunk) {
      if (!JS_RE.test(chunk.fileName)) return null
      const out = await minify(code, chunk.fileName)
      return { code: out.code, map: (out.map as any) ?? null }
    },
  }
}
