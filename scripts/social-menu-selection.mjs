// Publication time is not the same as the date a meal is served.
export function selectSocialMenu(posts, today) {
  const candidates = posts.filter(post => post.imageUrl && post.publishedAt
    && !/인스타주소|뉴스소식|이전 안내|이벤트 참여|방송 출연|채용 공고/.test(post.text ?? ''))
    .filter(post => Number.isFinite(Date.parse(post.publishedAt)) && post.publishedAt.slice(0, 10) <= today && Date.parse(today) - Date.parse(post.publishedAt) < 14 * 86400000)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  // A dated menu for today takes precedence over tomorrow's advance notice.
  const selected = candidates.find(post => post.menuDate === today) ?? candidates.find(post => !post.menuDate || post.menuDate <= today)
  if (!selected) return null
  return {
    imageUrl: selected.imageUrl, sourceUrl: selected.sourceUrl,
    sourcePublishedAt: selected.publishedAt, isFallback: false,
    ...(selected.menuDate ? { periodStart: selected.menuDate, periodEnd: selected.menuDate } : {}),
  }
}

export function captionMenuDate(text, publishedAt) {
  const match = text?.match(/(?:식단|메뉴|정담식당|\d{4}년)\s*(\d{1,2})월\s*(\d{1,2})일/)
  if (!match) return undefined
  const day = `${publishedAt.slice(0, 4)}-${match[1].padStart(2, '0')}-${match[2].padStart(2, '0')}`
  // Reject implausible dates rather than attaching a random promotional date.
  return Math.abs(Date.parse(day) - Date.parse(publishedAt)) < 14 * 86400000 ? day : undefined
}

export function kakaoPosts(posts, profileId) {
  return posts.map(post => {
    const timestamp = post.published_at ?? post.created_at
    const publishedAt = timestamp && Number.isFinite(Number(timestamp)) ? new Date(Number(timestamp) < 1e12 ? Number(timestamp) * 1000 : Number(timestamp)).toISOString() : null
    const contents = Array.isArray(post.contents) ? post.contents.map(item => item.v ?? '').join(' ') : post.contents ?? ''
    const text = `${post.title ?? ''} ${contents}`
    const media = post.media?.find(item => item.type !== 'video' && (item.xlarge_url || item.url))
    return { text, publishedAt, imageUrl: media?.xlarge_url ?? media?.url,
      sourceUrl: (post.permalink ?? `https://pf.kakao.com/${profileId}/${post.id}`).replace(/^http:/, 'https:'),
      menuDate: publishedAt ? captionMenuDate(text, publishedAt) : undefined }
  })
}

export function instagramPosts(nodes, username) {
  return nodes.map(node => {
    const publishedAt = node.taken_at_timestamp ? new Date(node.taken_at_timestamp * 1000).toISOString() : null
    const text = node.edge_media_to_caption?.edges?.map(edge => edge.node.text).join('\n') ?? ''
    return { text, publishedAt, imageUrl: node.display_url ?? node.thumbnail_src,
      sourceUrl: `https://www.instagram.com/${username}/p/${node.shortcode}/`,
      menuDate: publishedAt ? captionMenuDate(text, publishedAt) : undefined }
  })
}

// The public profile embed delivers its public grid as JSON in the page itself.
// No authenticated API, session cookie, or fixed historical shortcode is required.
export function parseInstagramEmbed(html) {
  const posts = new Map()
  const visit = (value, depth = 0) => {
    if (!value || depth > 40) return
    if (typeof value === 'string') {
      if (value.trim().startsWith('{') || value.trim().startsWith('[')) {
        try { visit(JSON.parse(value), depth + 1) } catch { /* Not JSON */ }
      }
    } else if (typeof value === 'object') {
      if (value.shortcode && value.display_url && value.taken_at_timestamp) posts.set(value.shortcode, value)
      for (const child of Object.values(value)) visit(child, depth + 1)
    }
  }
  for (const script of html.matchAll(/<script\b[^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { visit(JSON.parse(script[1])) } catch { /* Ignore unrelated markup */ }
  }
  // Older public embed pages wrap the same JSON as a quoted string in a script.
  // Decode JSON strings only; never execute remote JavaScript.
  for (const literal of html.matchAll(/"(?:\\.|[^"\\])*"/g)) {
    if (literal[0].includes('graphql_media') && literal[0].includes('shortcode_media')) {
      try { visit(JSON.parse(literal[0])) } catch { /* Changed public format */ }
    }
  }
  return [...posts.values()]
}
