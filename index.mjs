import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const INTERVAL_MS = 240_000
const TIMEOUT_MS = 30_000

// Scroll Lock은 토글 키라서 누른 뒤 켜져 있으면 한 번 더 눌러 끈다 (키보드 표시등이 켜진 채로 남지 않게).
const WINDOWS = `
Add-Type -AssemblyName System.Windows.Forms
$w = New-Object -ComObject Wscript.Shell
$w.SendKeys('{SCROLLLOCK}')
Start-Sleep -Milliseconds 100
if ([System.Windows.Forms.Control]::IsKeyLocked('Scroll')) { $w.SendKeys('{SCROLLLOCK}') }
`
// shortcut: X11 전용이다 (xdotool, xset 필요), Wayland가 필요해지면 ydotool 등으로 바꾼다.
const LINUX = `set -e
xdotool key Scroll_Lock
if xset q | grep -q 'Scroll Lock: *on'; then xdotool key Scroll_Lock; fi
`

// shortcut: macOS에는 Scroll Lock이 없어 키 대신 caffeinate -u로 사용자 활동을 알린다, 키가 꼭 필요해지면 osascript(손쉬운 사용 권한 필요)로 바꾼다.
const commands = {
  win32: ['powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', WINDOWS]],
  darwin: ['caffeinate', ['-u', '-t', '1']],
  linux: ['sh', ['-c', LINUX]],
}

const run = promisify(execFile)

/** @type {(ctx: import('@rig-works/plugin').PluginContext) => void} */
export default function plugin(ctx) {
  const command = commands[process.platform]
  if (!command) return ctx.log.warn(`unsupported platform: ${process.platform}`)
  const [cmd, args] = command

  const press = async () => {
    try {
      await run(cmd, args, { timeout: TIMEOUT_MS, windowsHide: true })
    } catch (e) {
      ctx.log.error('cannot press the key:', e)
    }
  }
  void press()
  ctx.timer.setInterval(press, INTERVAL_MS)
}
