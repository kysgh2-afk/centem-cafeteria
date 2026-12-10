export const NAVER_PLACE_FEED_URL = 'https://pcmap.place.naver.com/restaurant/3340010367/feed'

function text(html) {
  return html.replace(/<br\s*\/?\s*>/gi, '\n').replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').trim()
}
function escape(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

export function parseNaverPlaceMenu(html) {
  for (const match of html.matchAll(/<li\b[^>]*class=["'][^"']*\bplace_apply_pui\b[^"']*["'][^>]*>([\s\S]*?)<\/li>/gi)) {
    const block = match[1]
    const title = text(block.match(/<div\b[^>]*class=["'][^"']*\bpui__dGLDWy\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)?.[1] ?? '')
    const body = text(block.match(/<div\b[^>]*class=["'][^"']*\bpui__vn15t2\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i)?.[1] ?? '')
    if (!title.startsWith('알림') || !/오늘의?\s*(?:밥상|대표\s*메뉴|메뉴)|식단표/.test(body) || /EVENT|이벤트|식권.*증정/i.test(title)) continue
    const rawImage = block.match(/<a\b[^>]*class=["'][^"']*\bplace_thumb\b[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*src=["']([^"']+)/i)?.[1]
    let imageUrl
    if (rawImage) {
      try {
        const image = new URL(rawImage.replace(/&amp;/g, '&'))
        const original = new URL(image.searchParams.get('src') ?? image.href)
        if (original.protocol === 'https:' && original.hostname === 'ldb-phinf.pstatic.net') imageUrl = original.href
      } catch { /* Text remains available without a usable image. */ }
    }
    return {
      title, imageUrl,
      menuBoardHtml: `<section class="p-2 text-sm leading-relaxed"><h4 class="font-bold mb-3">${escape(title)}</h4>${body.split(/\n+/).filter(Boolean).map(line => `<p>${escape(line)}</p>`).join('')}<p class="mt-3 text-slate-500">네이버 소식 원문 기준 · 게시물의 날짜를 확인해 주세요.</p></section>`,
    }
  }
  return null
}
