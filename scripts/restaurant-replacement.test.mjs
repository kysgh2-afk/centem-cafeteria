import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('폐업한 만나와 새 식당을 구분하고 확인된 가격·운영 정보를 등록한다', async () => {
  const { cafeterias } = JSON.parse(await readFile(new URL('../public/data/cafeterias.json', import.meta.url), 'utf8'))
  assert.equal(cafeterias.length, 8)
  assert.ok(!cafeterias.some(c => c.id === 'manna'))
  const restaurant = cafeterias.find(c => c.id === 'haeundae-bapsang')
  assert.equal(restaurant.name, '해운대밥상 센텀점')
  assert.equal(restaurant.prices.lunch, 7500)
  assert.equal(restaurant.prices.dinner, undefined)
  assert.equal(restaurant.hours.lunch, '10:30 – 13:30')
  assert.ok(restaurant.menuLink.endsWith('/3340010367/feed'))
  assert.ok(restaurant.mapUrl.includes('3340010367'))
  const collector = await readFile(new URL('./fetch-menus.mjs', import.meta.url), 'utf8')
  assert.ok(!collector.includes('jusik1606'))
})
