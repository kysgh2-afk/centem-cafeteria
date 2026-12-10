import { test } from 'node:test'
import assert from 'node:assert/strict'
import { selectSocialMenu, kakaoPosts, instagramPosts, captionMenuDate, parseInstagramEmbed } from './social-menu-selection.mjs'
const post = (date, extra = {}) => ({ publishedAt: `${date}T01:00:00Z`, imageUrl: 'https://example.com/menu.jpg', sourceUrl: `https://example.com/${date}`, ...extra })
test('sorts recent posts rather than using pinned order and excludes notices', () => {
  const result = selectSocialMenu([post('2026-12-01'), post('2026-12-10', { text: '인스타주소' }), post('2026-12-09')], '2026-12-10')
  assert.equal(result.sourcePublishedAt, '2026-12-09T01:00:00Z')
  assert.equal(result.periodStart, undefined)
})
test('today menu wins over upcoming menu; undated recent post is allowed', () => {
  const result = selectSocialMenu([post('2026-12-10', { menuDate: '2026-12-11' }), post('2026-12-09', { menuDate: '2026-12-10' })], '2026-12-10')
  assert.equal(result.periodStart, '2026-12-10')
})
test('missing image, stale historical fallback, and future-only menu return no result', () => {
  assert.equal(selectSocialMenu([post('2026-01-01'), post('2026-12-10', { imageUrl: null }), post('2026-12-10', { menuDate: '2026-12-11' })], '2026-12-10'), null)
})
test('Kakao content arrays, publication timestamps and image media are normalized', () => {
  const [p] = kakaoPosts([{ id: 1, created_at: Date.parse('2026-12-10'), contents: [{ v: '정담식당 12월 10일' }], media: [{ type: 'video', url: 'video' }, { type: 'image', xlarge_url: 'menu' }] }], '_test')
  assert.equal(p.imageUrl, 'menu')
  assert.equal(p.menuDate, '2026-12-10')
  assert.equal(p.sourceUrl, 'https://pf.kakao.com/_test/1')
})
test('Instagram timestamps remain distinct from unverified meal dates', () => {
  const [p] = instagramPosts([{ taken_at_timestamp: Date.parse('2026-12-09') / 1000, shortcode: 'recent', display_url: 'menu', edge_media_to_caption: { edges: [{ node: { text: '오늘도 맛있게' } }] } }], 'restaurant')
  assert.equal(p.menuDate, undefined)
  assert.equal(p.sourceUrl, 'https://www.instagram.com/restaurant/p/recent/')
  assert.equal(captionMenuDate('메뉴 2월 1일', p.publishedAt), undefined)
  assert.equal(captionMenuDate('2026년 12월 10일 메뉴', '2026-12-10T01:22:19Z'), '2026-12-10')
})
test('public embed JSON and escaped JSON are decoded without running scripts', () => {
  const node = { shortcode: 'current', display_url: 'https://example.com/menu.jpg', taken_at_timestamp: 1796865739 }
  const json = JSON.stringify({ graphql_media: [{ shortcode_media: node }] })
  assert.equal(parseInstagramEmbed(`<script type="application/json">${json}</script>`)[0].shortcode, 'current')
  assert.equal(parseInstagramEmbed(`<script>display(${JSON.stringify(json)})</script>`)[0].shortcode, 'current')
  assert.deepEqual(parseInstagramEmbed('<html>Login required</html>'), [])
})
