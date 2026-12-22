import findFormat from './findFormat'

describe('findFormat', () => {
  test.each([
    ['date', ['2024-02-29', '1999-12-31']],
    ['timestamp', ['2024-06-02T14:00:00.000Z', '2024-06-02T10:00-04:00', '2024-06-02T10:00:00+0530']],
    ['uuid', ['123e4567-e89b-12d3-a456-426614174000', '123E4567-E89B-12D3-A456-426614174000']],
    ['email', ['a@example.com', 'first.last+tag@mail.example.org']],
    ['url', ['https://example.com', 'http://localhost:3000/a?b=c#d']]
  ])('finds %s', (format, texts) => {
    expect(findFormat(texts)).toBe(format)
  })

  test.each([
    ['a day that does not exist', '2024-02-30'],
    ['a timestamp on such a day', '2024-02-30T10:00:00Z'],
    ['a timestamp without an offset', '2024-06-02T14:00:00'],
    ['a moment past the year 9999', '9999-12-31T23:59:00-01:00'],
    ['another date order', '02/06/2024'],
    ['an email without a full domain', 'a@example'],
    ['a url with a space', 'https://example.com/a b'],
    ['a url without a host', 'https:///a'],
    ['other text', 'hello'],
    ['empty text', '']
  ])('%s has none', (_, text) => {
    expect(findFormat([text])).toBe(null)
  })

  test('there is none when one text differs, or without text', () => {
    expect(findFormat(['2024-01-01', 'soon'])).toBe(null)
    expect(findFormat(['2024-01-01', '2024-01-01T00:00:00Z'])).toBe(null)
    expect(findFormat([])).toBe(null)
  })

  test('long text that almost matches is still quick', () => {
    const start = performance.now()
    expect(findFormat([`a@${'a.'.repeat(50000)}`])).toBe(null)
    expect(findFormat([`https://${'a'.repeat(100000)} `])).toBe(null)
    expect(performance.now() - start).toBeLessThan(1000)
  })
})
