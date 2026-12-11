/**
 * Календарная дата без времени и часового пояса: 'YYYY-MM-DD'.
 * Вся логика сроков работает с календарными днями, а не с Date,
 * чтобы не зависеть от часового пояса устройства пользователя.
 */
export type CalendarDate = `${number}-${number}-${number}`

const DAY_MS = 86_400_000
const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/

export function isCalendarDate(value: string): value is CalendarDate {
  const m = ISO_RE.exec(value)
  if (!m) return false
  const [, y, mo, d] = m.map(Number) as [number, number, number, number]
  const dt = new Date(Date.UTC(y, mo - 1, d))
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d
}

function parse(date: CalendarDate): number {
  const m = ISO_RE.exec(date)
  if (!m) throw new RangeError(`Invalid calendar date: ${date}`)
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
}

function format(utcMs: number): CalendarDate {
  return new Date(utcMs).toISOString().slice(0, 10) as CalendarDate
}

/** Порядковый номер дня — удобно для разницы между датами */
export const dayNumber = (date: CalendarDate): number => Math.round(parse(date) / DAY_MS)

export const addDays = (date: CalendarDate, days: number): CalendarDate =>
  format(parse(date) + days * DAY_MS)

/** b − a в днях */
export const diffDays = (a: CalendarDate, b: CalendarDate): number => dayNumber(b) - dayNumber(a)

/** Текущая календарная дата в заданном часовом поясе */
export function todayIn(timeZone: string, now: Date = new Date()): CalendarDate {
  // en-CA форматирует как YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now) as CalendarDate
}

const dayMonthFmt = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

/** '2027-03-01' → '1 марта' */
export const formatDayMonth = (date: CalendarDate): string => dayMonthFmt.format(parse(date))
