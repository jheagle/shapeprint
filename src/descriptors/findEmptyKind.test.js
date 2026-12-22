import findEmptyKind from './findEmptyKind'

describe('findEmptyKind', () => {
  test('tells an empty array from an empty object', () => {
    expect(findEmptyKind([])).toBe('array')
    expect(findEmptyKind({})).toBe('object')
  })

  test.each([[[1]], [{ a: 1 }], [null], [undefined], [''], [0], [new Date()], [new Map()], [() => {}]])('%p is not one', value => {
    expect(findEmptyKind(value)).toBe(null)
  })
})
