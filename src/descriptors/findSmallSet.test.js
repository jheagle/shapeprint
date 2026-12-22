import findSmallSet from './findSmallSet'

describe('findSmallSet', () => {
  test('finds a few texts that repeat, in the order first seen', () => {
    expect(findSmallSet(['open', 'closed', 'open', 'open'])).toEqual(['open', 'closed'])
  })

  test('there is none when they are seen less than twice on average, or without text', () => {
    expect(findSmallSet(['Ada', 'Alan', 'Ada'])).toBe(null)
    expect(findSmallSet([])).toBe(null)
  })

  test('there may be 10, or as many as asked; 0 finds none', () => {
    const texts = count => Array.from({ length: count * 2 }, (_, i) => `text ${i % count}`)
    expect(findSmallSet(texts(10))).toHaveLength(10)
    expect(findSmallSet(texts(11))).toBe(null)
    expect(findSmallSet(texts(11), 11)).toHaveLength(11)
    expect(findSmallSet(texts(1), 0)).toBe(null)
  })
})
