import test from 'node:test'
import assert from 'node:assert/strict'
import { buildCentumCrontab } from './install-server-cron.mjs'

const job = '/app/public_html/maintenance/server-menu-update.mjs'
const log = '/app/tmp/centum-menu-scheduler/update.log'
test('UTC 오전 1시로 등록하고 다른 예약은 그대로 유지한다', () => {
  const existing = 'MAILTO=""\n5 2 * * * /usr/bin/php /other-app/task.php\n'
  const result = buildCentumCrontab(existing, job, log)
  assert.ok(result.text.includes(existing.trimEnd()))
  assert.ok(result.entry.startsWith('0 1 * * * /usr/bin/node '))
  assert.ok(result.text.includes('10:00 Asia/Seoul'))
})
test('반복 설치와 과거 시험 예약이 중복 실행을 만들지 않는다', () => {
  const previous = `4 16 14 10 * /usr/bin/node ${job}\n`
  const first = buildCentumCrontab(previous, job, log)
  const second = buildCentumCrontab(first.text, job, log)
  assert.equal(first.text, second.text)
  assert.equal(second.text.split(job).length - 1, 1)
})
test('기존 시간대 설정이나 불완전한 관리 블록은 임의로 덮어쓰지 않는다', () => {
  assert.throws(() => buildCentumCrontab('CRON_TZ=Asia/Seoul\n', job, log), /timezone/)
  assert.throws(() => buildCentumCrontab('# BEGIN CENTUM_LUNCH_DAILY\n', job, log), /Incomplete/)
})
