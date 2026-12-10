import test from 'node:test'
import assert from 'node:assert/strict'
import { parseNaverPlaceMenu } from './naver-place-menu.mjs'

const post = (title, body, image = '') => `<li class="place_apply_pui sjRRS">${image}<div class="pui__dGLDWy">${title}</div><div class="pui__vn15t2"><div>${body}</div></div></li>`
test('상단 이벤트가 아니라 식단 알림을 선택한다', () => {
  const html = post('EVENT 식권 증정', '오늘의 밥상') + post('알림 12월 10일', '오늘의 대표 메뉴<br>닭간장조림', '<a class="place_thumb"><img src="https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2Fmenu.jpg&amp;type=f"></a>')
  const menu = parseNaverPlaceMenu(html)
  assert.equal(menu.title, '알림 12월 10일')
  assert.equal(menu.imageUrl, 'https://ldb-phinf.pstatic.net/menu.jpg')
  assert.match(menu.menuBoardHtml, /닭간장조림/)
})
test('빈 응답·이벤트만 있는 페이지를 식단으로 간주하지 않는다', () => {
  assert.equal(parseNaverPlaceMenu('요청이 제한되었습니다'), null)
  assert.equal(parseNaverPlaceMenu(post('EVENT 할인', '오늘의 밥상')), null)
})
test('본문을 HTML로 실행하지 않고 외부 이미지 도메인을 제한한다', () => {
  const menu = parseNaverPlaceMenu(post('알림 오늘', '오늘의 메뉴 &lt;script&gt;alert(1)&lt;/script&gt;', '<a class="place_thumb"><img src="https://example.org/photo.jpg"></a>'))
  assert.equal(menu.imageUrl, undefined)
  assert.ok(!menu.menuBoardHtml.includes('<script>'))
  assert.match(menu.menuBoardHtml, /&lt;script&gt;/)
})
