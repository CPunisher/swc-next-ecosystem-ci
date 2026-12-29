import { execSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

if (!process.env.PUPPETEER_EXECUTABLE_PATH) {
  const home = os.homedir()
  const chrome = [
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ...fs.globSync(path.join(home, '.cache/puppeteer/chrome/*/chrome-linux64/chrome')).sort().reverse(),
    ...fs.globSync(path.join(home, '.cache/ms-playwright/chromium-*/chrome-linux64/chrome')).sort().reverse(),
  ].find((p) => fs.existsSync(p))
  if (chrome) {
    process.env.PUPPETEER_EXECUTABLE_PATH = chrome
    process.env.PUPPETEER_SKIP_DOWNLOAD ??= 'true'
  }
}

export type MinifySync = (
  source: string,
  options?: Record<string, unknown>,
) => { code: string; map?: unknown }

export const WORKSPACE_DIR = path.resolve(import.meta.dirname, 'workspace')

export const SWC_MINIFIER_PATH =
  process.env.SWC_MINIFIER_PATH ??
  path.resolve(import.meta.dirname, '../swc-experimental/npm/minifier/dist/index.js')

let _minifySync: MinifySync | undefined

export async function loadMinifier(): Promise<MinifySync> {
  if (!_minifySync) {
    const mod = (await import(pathToFileURL(SWC_MINIFIER_PATH).href)) as {
      minifySync: MinifySync
    }
    _minifySync = mod.minifySync
  }
  return _minifySync
}

export async function minify(source: string, filename: string, sourceMap = true) {
  const minifySync = await loadMinifier()
  return minifySync(source, {
    filename,
    sourceMap,
    comments: 'none',
    minifier: { target: 'es2022', compress: true, mangle: true },
    generator: { minify: true },
  })
}

const EXCLUDE_RE = /[/\\](node_modules|dist|tests?|__tests__|__mocks__)[/\\]|\.(test|spec)\.[cm]?[jt]sx?$/

export function shouldMinify(filePath: string, rootDir?: string): boolean {
  const clean = filePath.split('?', 1)[0]
  if (clean.startsWith('\0') || EXCLUDE_RE.test(clean)) return false
  if (!/\.(?:[cm]?[jt]sx?|vue|svelte)$/.test(clean)) return false
  if (rootDir) {
    const root = fs.realpathSync.native(rootDir)
    const target = fs.existsSync(clean) ? fs.realpathSync.native(clean) : path.resolve(clean)
    if (!target.startsWith(root + path.sep)) return false
  }
  return true
}

export function exec(cmd: string, cwd: string, env?: Record<string, string>) {
  console.log(`$ ${cmd}`)
  execSync(cmd, {
    cwd,
    stdio: 'inherit',
    env: env ? { ...process.env, ...env } : process.env,
  })
}

export interface RepoOptions {
  name: string
  repo: string
  commit: string
  install?: string
  build?: string
  test: string | ((dir: string) => Promise<void> | void)
  patchFiles?: Record<string, (content: string) => string>
  env?: Record<string, string>
}

export async function runInRepo(options: RepoOptions) {
  const dir = path.join(WORKSPACE_DIR, options.name)
  if (!fs.existsSync(path.join(dir, '.git'))) {
    fs.mkdirSync(dir, { recursive: true })
    exec(`git init && git remote add origin https://github.com/${options.repo}.git`, dir)
  }

  let head = ''
  try {
    head = execSync('git rev-parse HEAD', {
      cwd: dir,
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {}

  if (head !== options.commit) {
    exec(`git fetch --depth 1 origin ${options.commit} && git checkout --force ${options.commit}`, dir)
  } else {
    exec('git reset --hard HEAD && git clean -fd -e node_modules', dir)
  }

  const installCmd =
    options.install ??
    (fs.existsSync(path.join(dir, 'pnpm-lock.yaml'))
      ? 'pnpm install --frozen-lockfile --config.manage-package-manager-versions=false'
      : fs.existsSync(path.join(dir, 'package-lock.json'))
        ? 'npm ci'
        : `npm install --before=${execSync('git show -s --format=%cI HEAD', { cwd: dir, encoding: 'utf-8' }).trim()}`)
  exec(installCmd, dir)

  if (options.patchFiles) {
    for (const [relPath, patch] of Object.entries(options.patchFiles)) {
      const file = path.join(dir, relPath)
      fs.writeFileSync(file, patch(fs.readFileSync(file, 'utf-8')))
    }
  }

  if (options.build) {
    exec(options.build, dir, options.env)
  }

  if (typeof options.test === 'function') {
    await options.test(dir)
  } else {
    exec(options.test, dir, options.env)
  }
}
