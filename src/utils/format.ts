/** Русская плюрализация: pluralize(5, ['день', 'дня', 'дней']) → 'дней' */
export function pluralize(n: number, [one, few, many]: readonly [string, string, string]): string {
  const abs = Math.abs(n)
  const m10 = abs % 10
  const m100 = abs % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few
  return many
}

export const DAYS = ['день', 'дня', 'дней'] as const
export const GIFTS = ['подарок', 'подарка', 'подарков'] as const

const NBSP = ' '

/**
 * Типографика: «5 000» и «500 ₽», «30 см», «15 %» не разрываются переносом строки.
 * «руб»/«см» — только отдельным словом (не «рублей», «смена»).
 */
export const keepTogether = (text: string): string =>
  text
    .replace(/(\d)\s+(?=\d{3}\b)/g, `$1${NBSP}`)
    .replace(/\s+(₽|%|руб\.?(?![а-яё])|см(?![а-яё]))/gi, `${NBSP}$1`)
    // тире не должно начинать строку
    .replace(/\s+—/g, `${NBSP}—`)

export const isExternalUrl = (url: string): boolean => /^https?:\/\//i.test(url)
