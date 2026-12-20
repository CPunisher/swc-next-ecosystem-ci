import { minify } from '../shared.ts'

const JS_RE = /\.[cm]?js$/

export function viteBuildMinifierPlugin() {
  return {
    name: 'swc-next-minifier',
    enforce: 'post' as const,
    config: () => ({ build: { minify: false } }),
    async renderChunk(code: string, chunk: { fileName: string }) {
      if (!JS_RE.test(chunk.fileName)) return null
      const out = await minify(code, chunk.fileName)
      return { code: out.code, map: out.map ?? null }
    },
  }
}
