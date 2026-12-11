import type { Gift } from '@/types/gift'
import { isCalendarDate, type CalendarDate } from './date'
import { resolveValidity, type ValidityState } from './validity'
import { describeValidity, type ValidityText } from './validityText'

export interface GiftView {
  gift: Gift
  /** Постоянный номер карточки (по порядку в данных, не меняется при сортировке) */
  number: number
  validity: { state: ValidityState; text: ValidityText } | null
  isExpired: boolean
}

interface Context {
  startDate: CalendarDate
  today: CalendarDate
  urgentDays: number
}

/**
 * Готовит карточки к отображению:
 * считает сроки и уносит истёкшие подарки в конец, сохраняя исходный порядок остальных.
 */
export function buildGiftViews(gifts: readonly Gift[], ctx: Context): GiftView[] {
  const views = gifts.map<GiftView>((gift, i) => {
    if (!gift.validity) return { gift, number: i + 1, validity: null, isExpired: false }
    const state = resolveValidity(gift.validity, ctx.startDate, ctx.today)
    return {
      gift,
      number: i + 1,
      validity: { state, text: describeValidity(gift.validity, state, ctx.urgentDays) },
      isExpired: state.status === 'expired',
    }
  })

  // Array.prototype.sort стабилен (ES2019+)
  return views.sort((a, b) => Number(a.isExpired) - Number(b.isExpired))
}

/** Проверка данных: ловит опечатки в gifts.ts на этапе разработки и в тестах */
export function validateGifts(gifts: readonly Gift[]): string[] {
  const errors: string[] = []
  const ids = new Set<string>()

  for (const g of gifts) {
    const where = `gift "${g.id}"`
    if (ids.has(g.id)) errors.push(`${where}: duplicate id`)
    ids.add(g.id)

    if (!g.partner.trim()) errors.push(`${where}: empty partner`)

    const v = g.validity
    if (v && 'days' in v && (!Number.isInteger(v.days) || v.days < 1)) {
      errors.push(`${where}: validity.days must be a positive integer`)
    }
    if (v && 'until' in v && !isCalendarDate(v.until)) {
      errors.push(`${where}: validity.until must be YYYY-MM-DD`)
    }
    if (g.image && (g.image.width <= 0 || g.image.height <= 0)) {
      errors.push(`${where}: image width/height are required`)
    }
  }
  return errors
}
