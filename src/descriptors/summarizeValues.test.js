import summarizeValues from './summarizeValues'

const none = { format: null, integer: null, minimum: null, maximum: null, values: null }

describe('summarizeValues', () => {
  test('sums up text and numbers apart, and ignores the rest', () => {
    expect(summarizeValues(['a', 'a', 4, 2, null, true, {}])).toEqual({ format: null, integer: true, minimum: 2, maximum: 4, values: ['a'] })
  })

  test('a field with a format never lists its values', () => {
    expect(summarizeValues(['a@example.com', 'a@example.com'])).toEqual({ ...none, format: 'email' })
  })

  test('is null when there is nothing to say', () => {
    expect(summarizeValues(['Ada', 'Alan'])).toBe(null)
    expect(summarizeValues([null, true])).toBe(null)
    expect(summarizeValues(['a', 'a'], 0)).toBe(null)
  })
})
