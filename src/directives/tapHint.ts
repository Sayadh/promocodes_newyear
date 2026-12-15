import type { Directive } from 'vue'

/**
 * v-tap-hint="index" — запускает анимацию «золотого пробуждения» (styles/tap-hint.css),
 * когда сама кнопка полностью появилась на экране, а не вся карточка:
 * в длинных карточках кнопки внизу иначе «просыпались» бы за кадром.
 * index — порядок в группе (волна по кнопкам одного ряда).
 */
let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        ;(entry.target as HTMLElement).dataset.tap = 'in'
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 1 },
  )
  return observer
}

const setIndex = (el: HTMLElement, i?: number) => el.style.setProperty('--tap-i', String(i ?? 0))

export const vTapHint: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    setIndex(el, binding.value)
    if ('IntersectionObserver' in window) getObserver().observe(el)
  },
  updated(el, binding) {
    setIndex(el, binding.value)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
