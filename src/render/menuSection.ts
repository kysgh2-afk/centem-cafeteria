import type { AppData } from '../types'
import { formatPrice, cafeteriaMapUrl } from '../services/menuService'
import { getGuidePage } from '../utils/guidePage'
import { periodLabel, renderMenuStatus } from './menuStatus'

export function renderWeekNav(data: AppData, selectedWeekId: string): string {
  const { weeks } = data.weekIndex
  const currentIndex = weeks.findIndex((w) => w.id === selectedWeekId)
  const hasPrev = currentIndex < weeks.length - 1
  const hasNext = currentIndex > 0

  return `
    <div class="flex items-center justify-between gap-4 mb-6">
      <button
        data-week-nav="prev"
        class="rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
          hasPrev
            ? 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            : 'bg-slate-100 text-slate-300 cursor-not-allowed'
        }"
        ${hasPrev ? '' : 'disabled'}
      >
        ← 이전 주
      </button>

      <div class="text-center">
        <p class="text-lg font-bold text-slate-900">${data.week.title}</p>
        <p class="text-xs text-slate-400 mt-0.5">
          ${periodLabel(data.week.weekStart, data.week.weekEnd)}
          · 자료 묶음 갱신 ${data.week.updatedAt}
        </p>
      </div>

      <button
        data-week-nav="next"
        class="rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
          hasNext
            ? 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            : 'bg-slate-100 text-slate-300 cursor-not-allowed'
        }"
        ${hasNext ? '' : 'disabled'}
      >
        다음 주 →
      </button>
    </div>
  `
}

function renderCardActions(menuLink: string | undefined, mapUrl: string, guidePage?: string): string {
  const menuButton = menuLink
    ? `
      <a
        href="${menuLink}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
      >
        메뉴 확인하기 →
      </a>
    `
    : ''

  const guideButton = guidePage
    ? `
      <a
        href="${guidePage}"
        class="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-orange-600 hover:bg-orange-50"
      >
        식당 안내 →
      </a>
    `
    : ''

  return `
    <div class="px-4 pb-4 pt-3 bg-slate-50 border-t border-slate-100">
      <div class="flex flex-col gap-2">
        ${menuButton}
        <a
          href="${mapUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
        >
          지도 보기 →
        </a>
        ${guideButton}
      </div>
    </div>
  `
}

function renderMenuContent(
  name: string,
  weekTitle: string,
  imageUrl?: string,
  menuBoardHtml?: string,
  sourceUrl?: string,
): string {
  if (imageUrl) {
    const alt = `${name} ${weekTitle} 식단표`
    const safeImageUrl = imageUrl.replace(/^http:/, 'https:')
    return `
      <figure class="p-4 bg-slate-50" data-menu-image-container>
        <button
          type="button"
          class="group block w-full text-left"
          data-menu-image-zoom
          data-image-src="${safeImageUrl}"
          data-image-alt="${alt}"
          aria-label="${name} 식단표 크게 보기"
        >
          <img
            src="${safeImageUrl}"
            alt="${alt}"
            class="w-full rounded-lg border border-slate-200 transition group-hover:opacity-95 cursor-zoom-in"
            loading="lazy"
            width="600"
            height="800"
          />
          <span class="mt-2 block text-center text-xs text-slate-400 group-hover:text-slate-600">
            클릭하여 크게 보기
          </span>
        </button>
        <div class="hidden rounded-xl border border-amber-200 bg-amber-50 p-5 text-center" data-menu-image-fallback>
          <p class="text-sm font-medium text-amber-900">식단표 이미지 주소가 만료됐어요.</p>
          ${sourceUrl ? `<a href="${sourceUrl}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">공식 메뉴 확인하기 →</a>` : ''}
        </div>
        <figcaption class="sr-only">${alt}</figcaption>
      </figure>
    `
  }

  if (menuBoardHtml) {
    return `
      <div class="menu-board overflow-x-auto p-4 bg-slate-50">
        ${menuBoardHtml}
      </div>
    `
  }

  if (sourceUrl) {
    return `
      <div class="p-8 text-center bg-slate-50">
        <p class="text-sm text-slate-500 mb-4">이번 주 식단표를 불러오지 못했습니다.</p>
        <a
          href="${sourceUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          공식 메뉴 보기 →
        </a>
      </div>
    `
  }

  return `<div class="p-8 text-center text-slate-400 text-sm">이번 주 식단표 이미지 준비 중</div>`
}

export interface MenuFilters {
  maxPrice: number | null
  favoritesOnly: boolean
}

export function renderMenuCards(data: AppData, filters: MenuFilters, favorites: Set<string>): string {
  const images = data.week.menuImages ?? {}
  const sourceUrls = data.week.menuSourceUrls ?? {}
  const menuBoards = data.week.menuBoardHtml ?? {}
  const cafeterias = data.cafeterias.filter((cafeteria) => {
    const matchesPrice = filters.maxPrice === null || cafeteria.prices.lunch <= filters.maxPrice
    const matchesFavorite = !filters.favoritesOnly || favorites.has(cafeteria.id)
    return matchesPrice && matchesFavorite
  })

  return `
    <div class="menu-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      ${cafeterias
        .map((c) => {
          const storedImageUrl = images[c.id]
          const sourceUrl = c.menuLinkMode === 'channel' ? c.menuLink ?? sourceUrls[c.id] : sourceUrls[c.id]
          const menuBoardHtml = menuBoards[c.id]
          const menuLink = sourceUrl ?? c.menuLink
          const meta = data.week.menuMeta?.[c.id]
          const imageUrl = storedImageUrl ? `${storedImageUrl}${storedImageUrl.includes('?') ? '&' : '?'}updated=${encodeURIComponent(meta?.fetchedAt ?? data.week.updatedAt)}` : undefined
          const imagePeriod = meta?.periodStart && meta?.periodEnd ? `${meta.periodStart} ~ ${meta.periodEnd}` : '적용 날짜 미확인'

          return `
            <article
              class="menu-card rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm"
              style="border-left: 4px solid ${c.color}"
            >
              <div class="px-5 py-4 border-b border-slate-100">
                <div class="flex items-start justify-between gap-3">
                  <h3 class="text-lg font-bold text-slate-900">${c.name}</h3>
                  <button type="button" data-favorite-id="${c.id}" class="favorite-button ${favorites.has(c.id) ? 'is-active' : ''}" aria-pressed="${favorites.has(c.id)}" aria-label="${c.name} 즐겨찾기">
                    <span aria-hidden="true">${favorites.has(c.id) ? '♥' : '♡'}</span>
                  </button>
                </div>
                <p class="text-sm text-slate-500 mt-1">
                  ${c.building} ${c.floor} · 점심 ${formatPrice(c.prices.lunch)}${c.prices.dinner ? ` · 저녁 ${formatPrice(c.prices.dinner)}` : ''}
                </p>
              </div>
              ${renderMenuStatus(data.week, c.id, Boolean(imageUrl || menuBoardHtml))}
              ${renderMenuContent(c.name, imagePeriod, imageUrl, menuBoardHtml, sourceUrl)}
              ${renderCardActions(menuLink, cafeteriaMapUrl(c), getGuidePage(c))}
            </article>
          `
        })
        .join('')}
    </div>
    ${cafeterias.length === 0 ? `<div class="empty-state"><p class="font-semibold text-slate-800">조건에 맞는 식당이 없어요.</p><p class="mt-1 text-sm text-slate-500">가격 또는 즐겨찾기 조건을 바꿔 보세요.</p></div>` : ''}
    ${renderMenuImageLightbox()}
  `
}

export function renderMenuImageLightbox(): string {
  return `
    <div
      id="menu-image-lightbox"
      class="fixed inset-0 z-50 hidden items-center justify-center bg-black/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="식단표 확대 보기"
    >
      <button
        type="button"
        data-lightbox-close
        class="absolute top-4 right-4 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-white hover:bg-white/20"
        aria-label="닫기"
      >
        닫기 ✕
      </button>
      <figure class="flex max-h-full max-w-full flex-col items-center">
        <img
          data-lightbox-image
          alt=""
          class="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
        />
        <figcaption data-lightbox-caption class="mt-3 text-center text-sm text-white/90"></figcaption>
      </figure>
    </div>
  `
}

export function bindMenuImageZoom(signal?: AbortSignal): void {
  const lightbox = document.getElementById('menu-image-lightbox')
  const lightboxImage = lightbox?.querySelector<HTMLImageElement>('[data-lightbox-image]')
  const lightboxCaption = lightbox?.querySelector<HTMLElement>('[data-lightbox-caption]')

  if (!lightbox || !lightboxImage || !lightboxCaption) return

  const listenerOptions = signal ? { signal } : undefined

  document.querySelectorAll<HTMLImageElement>('[data-menu-image-container] img').forEach((image) => {
    const showFallback = () => {
      const container = image.closest<HTMLElement>('[data-menu-image-container]')
      container?.querySelector<HTMLElement>('[data-menu-image-zoom]')?.classList.add('hidden')
      container?.querySelector<HTMLElement>('[data-menu-image-fallback]')?.classList.remove('hidden')
    }
    image.addEventListener('error', showFallback, listenerOptions)
    if (image.complete && image.naturalWidth === 0) showFallback()
  })

  const closeLightbox = () => {
    lightbox.classList.add('hidden')
    lightbox.classList.remove('flex')
    document.body.style.overflow = ''
    lightboxImage.removeAttribute('src')
    lightboxImage.alt = ''
    lightboxCaption.textContent = ''
  }

  const openLightbox = (src: string, alt: string) => {
    lightboxImage.src = src
    lightboxImage.alt = alt
    lightboxCaption.textContent = alt
    lightbox.classList.remove('hidden')
    lightbox.classList.add('flex')
    document.body.style.overflow = 'hidden'
    lightbox.querySelector<HTMLButtonElement>('[data-lightbox-close]')?.focus()
  }

  document.querySelectorAll<HTMLButtonElement>('[data-menu-image-zoom]').forEach((button) => {
    button.addEventListener(
      'click',
      () => {
        const src = button.dataset.imageSrc
        const alt = button.dataset.imageAlt ?? '식단표'
        if (src) openLightbox(src, alt)
      },
      listenerOptions,
    )
  })

  lightbox.querySelectorAll<HTMLElement>('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox, listenerOptions)
  })

  lightbox.addEventListener(
    'click',
    (event) => {
      if (event.target === lightbox) closeLightbox()
    },
    listenerOptions,
  )

  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && !lightbox.classList.contains('hidden')) {
        closeLightbox()
      }
    },
    listenerOptions,
  )
}

