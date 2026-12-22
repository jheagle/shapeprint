import describeNumbers from './describeNumbers'

describe('describeNumbers', () => {
  test('gives the smallest and largest, and whether all are whole', () => {
    expect(describeNumbers([3, -1, 2])).toEqual({ integer: true, minimum: -1, maximum: 3 })
    expect(describeNumbers([3, 2.5])).toEqual({ integer: false, minimum: 2.5, maximum: 3 })
  })

  test('NaN and Infinity are not whole, and do not count as smallest or largest', () => {
    expect(describeNumbers([1, NaN, Infinity])).toEqual({ integer: false, minimum: 1, maximum: 1 })
    expect(describeNumbers([NaN])).toBe(null)
  })

  test('there is none without numbers, and a very long list works', () => {
    expect(describeNumbers([])).toBe(null)
    expect(describeNumbers(Array.from({ length: 200000 }, (_, i) => i)).maximum).toBe(199999)
  })
})
