import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = resolve(__dirname, '..')
const isWin = process.platform === 'win32'
const electronExe = resolve(projectRoot, 'node_modules', 'electron', 'dist', 'electron.exe')
const electronBin = isWin ? electronExe : './node_modules/.bin/electron'

let electronStarted = false

const vite = spawn('npx', ['vite'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  shell: true,
  cwd: projectRoot
})

vite.stdout.on('data', (data) => {
  process.stdout.write(data)
  if (!electronStarted && (data.toString().includes('localhost:') || data.toString().includes('127.0.0.1:'))) {
    electronStarted = true
    console.log('\nVite ready — launching Electron...\n')
    launchElectron()
  }
})

vite.stderr.on('data', (data) => process.stderr.write(data))
vite.on('error', (err) => console.error('Vite error:', err))

process.on('exit', () => vite.kill())
process.on('SIGINT', () => { vite.kill(); process.exit(0) })

function launchElectron() {
  const electron = spawn(electronBin, [projectRoot], {
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV: 'development' },
    cwd: projectRoot,
    shell: false
  })
  electron.on('error', (err) => console.error('Electron spawn error:', err))
  electron.on('close', (code) => {
    vite.kill()
    process.exit(code ?? 0)
  })
}
