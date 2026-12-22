import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { exec, minify, runInRepo } from '../shared.ts'

export async function test() {
  await runInRepo({
    name: 'typescript',
    repo: 'microsoft/TypeScript',
    commit: '050880ce59e30b356b686bd3144efe24f875ebc8',
    build: 'npx hereby tsc',
    test: async (dir) => {
      const tscPath = path.join(dir, 'built/local/tsc.js')
      const origCode = fs.readFileSync(tscPath, 'utf-8')
      const origOut = path.join(dir, '.swc-orig-out')
      const minOut = path.join(dir, '.swc-min-out')

      // Compile TypeScript's own compiler with unminified tsc, then with minified tsc, and verify identical emit
      exec(
        `node ${JSON.stringify(tscPath)} -p src/compiler/tsconfig.json --outDir ${JSON.stringify(origOut)} --noEmit false --emitDeclarationOnly false --noCheck`,
        dir,
      )

      const { code } = await minify(origCode, tscPath, false)
      fs.writeFileSync(tscPath, code)

      exec(
        `node ${JSON.stringify(tscPath)} -p src/compiler/tsconfig.json --outDir ${JSON.stringify(minOut)} --noEmit false --emitDeclarationOnly false`,
        dir,
      )

      // Compare every emitted .js file byte-for-byte
      const origFiles = fs.globSync('**/*.js', { cwd: origOut }).sort()
      const minFiles = fs.globSync('**/*.js', { cwd: minOut }).sort()
      assert.deepEqual(minFiles, origFiles, 'emitted JS file list mismatch')
      assert.ok(origFiles.length > 50, `expected >50 emitted files, got ${origFiles.length}`)
      for (const rel of origFiles) {
        assert.equal(
          fs.readFileSync(path.join(minOut, rel), 'utf-8'),
          fs.readFileSync(path.join(origOut, rel), 'utf-8'),
          `emitted JS mismatch in ${rel}`,
        )
      }
      console.log(`Verified ${origFiles.length} self-hosted compiler JS files match byte-for-byte`)
    },
  })
}
