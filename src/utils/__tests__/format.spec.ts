import { describe, expect, it } from 'vitest'
import { DAYS, GIFTS, keepTogether, pluralize } from '../format'

describe('pluralize', () => {
  it.each([
    [1, 'подарок'],
    [2, 'подарка'],
    [5, 'подарков'],
    [11, 'подарков'],
    [12, 'подарков'],
    [21, 'подарок'],
    [22, 'подарка'],
  ])('%i → %s', (n, word) => expect(pluralize(n, GIFTS)).toBe(word))

  it('days', () => expect(pluralize(60, DAYS)).toBe('дней'))
})

describe('keepTogether', () => {
  it('binds thousands and units with NBSP', () => {
    expect(keepTogether('стоимостью 5 000 ₽')).toBe('стоимостью 5 000 ₽')
    expect(keepTogether('Пицца 30 см')).toBe('Пицца 30 см')
    expect(keepTogether('скидка 500 руб. на счёт')).toBe('скидка 500\u00A0руб. на счёт')
    expect(keepTogether('500 бонусных рублей')).toBe('500 бонусных рублей')
  })

  it('keeps an em dash attached to the previous word', () => {
    expect(keepTogether('Мужская стрижка — всего 690 ₽')).toBe(
      'Мужская стрижка\u00A0— всего 690\u00A0₽',
    )
  })
})
