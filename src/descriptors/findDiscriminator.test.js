import findDiscriminator from './findDiscriminator'

const find = (...shapes) => findDiscriminator(shapes.map((objects, reference) => ({ reference, objects })))

describe('findDiscriminator', () => {
  test('finds the key whose values split the shapes, with the values of each', () => {
    expect(find([{ id: 1, type: 'push' }, { id: 2, type: 'push' }, { id: 6, type: 'push' }], [{ id: 3, type: 'comment' }, { id: 4, type: 'review' }, { id: 5, type: 'review' }]))
      .toEqual({ key: 'type', shapes: [{ reference: 0, values: ['push'] }, { reference: 1, values: ['comment', 'review'] }] })
  })

  test('one value for each shape is enough when any of them repeats', () => {
    expect(find([{ type: 'a' }, { type: 'a' }], [{ type: 'b' }]).key).toBe('type')
  })

  test('an id is not a discriminator, even when a few repeat', () => {
    expect(find([{ id: 1 }], [{ id: 2 }])).toBe(null)
    expect(find([{ id: 1 }, { id: 1 }, { id: 2 }, { id: 3 }], [{ id: 4 }, { id: 5 }])).toBe(null)
  })

  test('a key does not count when shapes share a value, or an object lacks it or has null or an object there', () => {
    const b = { type: 'b' }
    expect(find([{ type: 'a' }, b], [b, b])).toBe(null)
    expect(find([{ type: 'a' }, { type: 'a' }], [b, {}])).toBe(null)
    expect(find([{ type: 'a' }, { type: 'a' }], [b, { type: null }])).toBe(null)
    expect(find([{ type: {} }, { type: {} }], [b, b])).toBe(null)
  })

  test('the key with the fewest values wins, then the first', () => {
    const objects = (...kinds) => kinds.map(kind => ({ kind, type: kind[0], same: kind[0] }))
    expect(find(objects('a1', 'a1', 'a2', 'a2'), objects('b1', 'b1')).key).toBe('type')
  })

  test('numbers and booleans work; 1 and "1" are different values', () => {
    expect(find([{ v: 1 }, { v: 1 }], [{ v: '1' }]).shapes.map(({ values }) => values)).toEqual([[1], ['1']])
    expect(find([{ on: true }, { on: true }], [{ on: false }]).key).toBe('on')
  })

  test('one shape has none', () => {
    expect(find([{ type: 'a' }, { type: 'a' }])).toBe(null)
    expect(find()).toBe(null)
  })
})
