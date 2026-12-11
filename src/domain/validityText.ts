import { DAYS, pluralize } from '@/utils/format'
import { formatDayMonth } from './date'
import type { Validity, ValidityState } from './validity'

export type ValidityTone = 'neutral' | 'urgent' | 'muted'

export interface ValidityText {
  primary: string
  secondary?: string
  tone: ValidityTone
}

/** Человекочитаемое описание срока для бейджа */
export function describeValidity(
  validity: Validity,
  state: ValidityState,
  urgentDays: number,
): ValidityText {
  const start = formatDayMonth(state.startDate)
  const end = formatDayMonth(state.endDate)

  switch (state.status) {
    case 'upcoming':
      return 'days' in validity
        ? {
            primary: `${state.totalDays} ${pluralize(state.totalDays, DAYS)}`,
            secondary: `с ${start}`,
            tone: 'neutral',
          }
        : { primary: `с ${start}`, secondary: `по ${end}`, tone: 'neutral' }

    case 'active': {
      const n = state.daysLeft
      if (n === 1) return { primary: 'Последний день', tone: 'urgent' }
      const verb = pluralize(n, ['Остался', 'Осталось', 'Осталось'])
      return {
        primary: `${verb} ${n} ${pluralize(n, DAYS)}`,
        secondary: `до ${end}`,
        tone: n <= urgentDays ? 'urgent' : 'neutral',
      }
    }

    case 'expired':
      return { primary: 'Срок действия истёк', tone: 'muted' }
  }
}
