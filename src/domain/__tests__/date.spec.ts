import { describe, expect, it } from 'vitest'
import { addDays, diffDays, formatDayMonth, isCalendarDate, todayIn } from '../date'

describe('date', () => {
  it('adds days across months and leap years', () => {
    expect(addDays('2027-01-01', 59)).toBe('2027-03-01')
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29')
    expect(addDays('2027-03-01', -1)).toBe('2027-02-28')
  })

  it('diffs days', () => {
    expect(diffDays('2027-01-01', '2027-02-13')).toBe(43)
    expect(diffDays('2027-01-10', '2027-01-01')).toBe(-9)
  })

  it('validates calendar dates', () => {
    expect(isCalendarDate('2027-02-13')).toBe(true)
    expect(isCalendarDate('2027-02-30')).toBe(false)
    expect(isCalendarDate('13.02.2027')).toBe(false)
  })

  it('resolves today in Moscow regardless of device time zone', () => {
    // 31 Dec 2026 21:30 UTC = 1 Jan 2027 00:30 MSK
    expect(todayIn('Europe/Moscow', new Date('2026-12-31T21:30:00Z'))).toBe('2027-01-01')
    expect(todayIn('Europe/Moscow', new Date('2026-12-31T20:59:59Z'))).toBe('2026-12-31')
  })

  it('formats in Russian genitive', () => {
    expect(formatDayMonth('2027-03-01')).toBe('1 марта')
    expect(formatDayMonth('2027-01-01')).toBe('1 января')
  })
})
