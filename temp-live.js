const http = require('http')
const path = require('path')
const { spawn } = require('child_process')

const PORT = 3070
const dir = __dirname

console.log('Starting server...')
const srv = spawn(process.execPath, [
  path.join(dir, 'node_modules', 'next', 'dist', 'bin', 'next'),
  'dev', '-p', String(PORT)
], { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'] })

srv.stdout.on('data', d => {
  process.stdout.write(d)
  if (d.toString().includes('Ready')) {
    setTimeout(async () => {
      try {
        const lt = require('localtunnel')
        const t = await lt({ port: PORT })
        console.log('\n========== ✅ LIVE ==========')
        console.log('🌐 URL: ' + t.url)
        console.log('📊 ADMIN: ' + t.url + '/admin')
        console.log('🔑 Pass: admin123')
        console.log('============================\n')
        const proto = t.url.startsWith('https') ? require('https') : require('http')
        setInterval(() => proto.get(t.url, () => {}).on('error', () => {}), 30000)
        t.on('close', () => process.exit())
      } catch(e) {
        console.log('Tunnel error:', e.message)
      }
    }, 5000)
  }
})

srv.stderr.on('data', d => process.stderr.write(d))
srv.on('error', e => { console.error('Server error:', e.message); process.exit(1) })
