import type { CalendarDate } from '@/domain/date'

/**
 * Глобальные настройки акции.
 * Все сроки действия подарков отсчитываются от `startDate`
 * в часовом поясе `timeZone` (аудитория — Раменское/Жуковский).
 */
export const campaign = {
  /** Первый день действия всех подарков (включительно) */
  startDate: '2027-01-01' as CalendarDate,
  timeZone: 'Europe/Moscow',
  /** Сколько дней до конца считается «скоро закончится» */
  urgentDays: 7,
} as const
