import { pathToFileURL } from 'node:url'
import { SWC_MINIFIER_PATH } from '../shared.ts'

export const SWC_MINIFIER_URL = pathToFileURL(SWC_MINIFIER_PATH).href

/**
 * Self-contained `minimizer-webpack-plugin` JS minify function (serialized to worker threads).
 */
export function webpackJsMinifySource(): string {
  return `'use strict';
const jsMinify = async (input, sourceMap) => {
  const [[filename, raw]] = Object.entries(input);
  const code = typeof raw === 'string' ? raw : raw.toString('utf-8');
  const { minifySync } = await import(process.env.SWC_MINIFIER_URL);
  const out = minifySync(code, {
    filename,
    sourceMap: Boolean(sourceMap),
    comments: 'none',
    minifier: { target: 'es2022', compress: true, mangle: true },
    generator: { minify: true },
  });
  return { code: out.code, map: out.map };
};
module.exports = jsMinify;
`
}
