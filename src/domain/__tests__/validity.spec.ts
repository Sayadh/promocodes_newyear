import { describe, expect, it } from 'vitest'
import { resolveValidity } from '../validity'
import { describeValidity } from '../validityText'

const START = '2027-01-01'

describe('resolveValidity — { days }', () => {
  const v = { days: 60 } as const

  it('is upcoming before the start', () => {
    const s = resolveValidity(v, START, '2026-12-12')
    expect(s).toMatchObject({
      status: 'upcoming',
      daysLeft: 60,
      endDate: '2027-03-01',
      totalDays: 60,
    })
  })

  it('counts the start day as day 1', () => {
    expect(resolveValidity(v, START, '2027-01-01')).toMatchObject({
      status: 'active',
      daysLeft: 60,
    })
    expect(resolveValidity(v, START, '2027-01-02')).toMatchObject({
      status: 'active',
      daysLeft: 59,
    })
  })

  it('is active on the last day and expired the day after', () => {
    expect(resolveValidity(v, START, '2027-03-01')).toMatchObject({ status: 'active', daysLeft: 1 })
    expect(resolveValidity(v, START, '2027-03-02')).toMatchObject({
      status: 'expired',
      daysLeft: 0,
    })
  })
})

describe('resolveValidity — { until }', () => {
  const v = { until: '2027-02-13' } as const

  it('includes the until date', () => {
    expect(resolveValidity(v, START, '2027-02-13')).toMatchObject({ status: 'active', daysLeft: 1 })
    expect(resolveValidity(v, START, '2027-02-14').status).toBe('expired')
  })

  it('computes total days from campaign start', () => {
    expect(resolveValidity(v, START, START)).toMatchObject({ totalDays: 44, daysLeft: 44 })
  })

  it('rejects an end before the start', () => {
    expect(() => resolveValidity({ until: '2026-12-31' }, START, START)).toThrow(RangeError)
  })
})

describe('describeValidity', () => {
  const d = (validity: Parameters<typeof resolveValidity>[0], today: string) =>
    describeValidity(validity, resolveValidity(validity, START, today as typeof START), 7)

  it('upcoming', () => {
    expect(d({ days: 60 }, '2026-12-12')).toEqual({
      primary: '60 дней',
      secondary: 'с 1 января',
      tone: 'neutral',
    })
    expect(d({ until: '2027-02-13' }, '2026-12-12')).toEqual({
      primary: 'с 1 января',
      secondary: 'по 13 февраля',
      tone: 'neutral',
    })
  })

  it('active with correct Russian plurals', () => {
    expect(d({ days: 60 }, '2027-01-02').primary).toBe('Осталось 59 дней')
    expect(d({ days: 60 }, '2027-02-09').primary).toBe('Остался 21 день')
    expect(d({ days: 60 }, '2027-02-27').primary).toBe('Осталось 3 дня')
    expect(d({ days: 60 }, '2027-02-27').tone).toBe('urgent')
    expect(d({ days: 60 }, '2027-01-02').secondary).toBe('до 1 марта')
  })

  it('last day and expired', () => {
    expect(d({ days: 60 }, '2027-03-01')).toEqual({ primary: 'Последний день', tone: 'urgent' })
    expect(d({ days: 60 }, '2027-03-02')).toEqual({ primary: 'Срок действия истёк', tone: 'muted' })
  })
})
