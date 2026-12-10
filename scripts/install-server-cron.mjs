import { execFile, spawn } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const run = promisify(execFile)
const BEGIN = '# BEGIN CENTUM_LUNCH_DAILY'
const END = '# END CENTUM_LUNCH_DAILY'
const quote = value => `'${value.replace(/'/g, `'"'"'`)}'`

export function buildCentumCrontab(existing, jobPath, logPath) {
  if (/^\s*(?:CRON_TZ|TZ)\s*=/m.test(existing)) throw new Error('Existing crontab timezone declarations require review; nothing changed')
  const kept = []
  let inside = false
  for (const line of existing.split(/\r?\n/)) {
    if (line === BEGIN) { if (inside) throw new Error('Malformed Centum cron block'); inside = true; continue }
    if (line === END) { if (!inside) throw new Error('Malformed Centum cron block'); inside = false; continue }
    if (inside) continue
    // Replace only entries for this exact application updater, never other apps' jobs.
    if (!line.trim().startsWith('#') && line.includes(jobPath)) continue
    kept.push(line)
  }
  if (inside) throw new Error('Incomplete Centum cron block; nothing changed')
  const entry = `0 1 * * * /usr/bin/node ${quote(jobPath)} >> ${quote(logPath)} 2>&1`
  return { entry, text: `${kept.join('\n').trimEnd()}\n\n${BEGIN}\n# 01:00 UTC = 10:00 Asia/Seoul\n${entry}\n${END}\n`.trimStart() }
}

async function writeCrontab(text) {
  await new Promise((resolvePromise, reject) => {
    const child = spawn('crontab', ['-'], { stdio: ['pipe', 'ignore', 'pipe'] })
    let errorOutput = ''
    child.stderr.on('data', chunk => { errorOutput += chunk })
    child.on('error', reject)
    child.stdin.on('error', reject)
    child.on('close', code => code === 0 ? resolvePromise() : reject(new Error(`crontab failed: ${errorOutput.trim()}`)))
    child.stdin.end(text)
  })
}

async function install(publicRoot) {
  const expected = '/home/1595464.cloudwaysapps.com/fxfpqzsvmv/public_html'
  if (resolve(publicRoot ?? '') !== expected) throw new Error('Unexpected application target; no changes made')
  const offset = (await run('date', ['+%z'])).stdout.trim()
  if (offset !== '+0000') throw new Error('Server is not using UTC; no cron changes made')
  const jobPath = join(expected, 'maintenance/server-menu-update.mjs')
  const privateRoot = resolve(expected, '..', 'tmp/centum-menu-scheduler')
  await run('/usr/bin/node', [jobPath, '--check'], { timeout: 30000 })
  let existing = ''
  try { existing = (await run('crontab', ['-l'])).stdout }
  catch (error) { if (!/no crontab/i.test(error.stderr ?? '')) throw error }
  const proposed = buildCentumCrontab(existing, jobPath, join(privateRoot, 'update.log'))

  // Prove the installed runtime can collect and publish before changing any schedule.
  await run('/usr/bin/node', [jobPath], { timeout: 12 * 60 * 1000, maxBuffer: 4 * 1024 * 1024 })
  const health = JSON.parse(await readFile(join(expected, 'data/menu-update-status.json'), 'utf8'))
  if (health.status !== 'success') throw new Error('Collection verification did not succeed; existing cron retained')
  await mkdir(privateRoot, { recursive: true })
  const backup = join(privateRoot, `crontab-before-${Date.now()}.txt`)
  await writeFile(backup, existing, { mode: 0o600 })
  await writeCrontab(proposed.text)
  try {
    const saved = (await run('crontab', ['-l'])).stdout
    if (!saved.split('\n').includes(proposed.entry)) throw new Error('Cron verification failed')
  } catch (error) {
    await writeCrontab(existing)
    throw error
  }
  const registration = { status: 'registered', schedule: '0 1 * * *', serverTimezone: 'UTC', localSchedule: '10:00 Asia/Seoul', registeredAt: new Date().toISOString(), collectionVerifiedAt: health.completedAt }
  const statusFile = join(expected, 'data/menu-update-schedule.json')
  await writeFile(`${statusFile}.tmp`, JSON.stringify(registration, null, 2) + '\n')
  await rename(`${statusFile}.tmp`, statusFile)
  console.log(JSON.stringify(registration))
}

if (process.argv.includes('--install')) {
  const index = process.argv.indexOf('--install')
  install(process.argv[index + 1]).catch(error => { console.error(error.message); process.exitCode = 1 })
}
