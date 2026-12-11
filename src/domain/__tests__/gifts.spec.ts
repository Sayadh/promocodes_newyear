import { describe, expect, it } from 'vitest'
import { gifts } from '@/data/gifts'
import type { Gift } from '@/types/gift'
import { buildGiftViews, validateGifts } from '../gifts'

const ctx = { startDate: '2027-01-01', urgentDays: 7 } as const

describe('real data', () => {
  it('gifts.ts is valid', () => {
    expect(validateGifts(gifts)).toEqual([])
  })
})

describe('buildGiftViews', () => {
  const sample: Gift[] = [
    { id: 'a', partner: 'A', validity: { until: '2027-01-10' } },
    { id: 'b', partner: 'B' },
    { id: 'c', partner: 'C', validity: { days: 60 } },
  ]

  it('keeps order while nothing is expired', () => {
    const v = buildGiftViews(sample, { ...ctx, today: '2027-01-05' })
    expect(v.map((x) => x.gift.id)).toEqual(['a', 'b', 'c'])
  })

  it('moves expired gifts to the end and keeps their original number', () => {
    const v = buildGiftViews(sample, { ...ctx, today: '2027-01-11' })
    expect(v.map((x) => x.gift.id)).toEqual(['b', 'c', 'a'])
    expect(v.at(-1)).toMatchObject({ number: 1, isExpired: true })
  })
})

describe('validateGifts', () => {
  it('reports bad data', () => {
    const errors = validateGifts([
      { id: 'x', partner: 'X', validity: { days: 0 } },
      { id: 'x', partner: ' ', validity: { until: '2027-02-30' } },
    ])
    expect(errors).toHaveLength(4)
  })
})
