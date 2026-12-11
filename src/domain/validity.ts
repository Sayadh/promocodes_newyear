import { addDays, diffDays, type CalendarDate } from './date'

/**
 * Срок действия подарка:
 * - `{ days: 60 }` — 60 календарных дней, считая день старта акции;
 * - `{ until: '2027-02-13' }` — до указанной даты включительно.
 */
export type Validity = { days: number } | { until: CalendarDate }

export type ValidityStatus = 'upcoming' | 'active' | 'expired'

export interface ValidityState {
  status: ValidityStatus
  /** Первый день действия (включительно) */
  startDate: CalendarDate
  /** Последний день действия (включительно) */
  endDate: CalendarDate
  totalDays: number
  /** Сколько дней осталось, считая сегодняшний. Для upcoming = totalDays, для expired = 0 */
  daysLeft: number
  /** Доля оставшегося срока, 0…1 */
  remaining: number
}

export function resolveValidity(
  validity: Validity,
  startDate: CalendarDate,
  today: CalendarDate,
): ValidityState {
  const endDate = 'days' in validity ? addDays(startDate, validity.days - 1) : validity.until
  const totalDays = diffDays(startDate, endDate) + 1

  if (totalDays < 1) {
    throw new RangeError(`Validity ends (${endDate}) before campaign start (${startDate})`)
  }

  let status: ValidityStatus
  let daysLeft: number

  if (diffDays(startDate, today) < 0) {
    status = 'upcoming'
    daysLeft = totalDays
  } else if (diffDays(today, endDate) >= 0) {
    status = 'active'
    daysLeft = diffDays(today, endDate) + 1
  } else {
    status = 'expired'
    daysLeft = 0
  }

  return { status, startDate, endDate, totalDays, daysLeft, remaining: daysLeft / totalDays }
}
