import { textFormat } from './samples/valueSummary'

const dateMatch: RegExp = /^\d{4}-\d{2}-\d{2}$/
// Seconds and their fraction are optional; the offset isn't: without one the text doesn't say which moment it means
const timestampMatch: RegExp = /^(\d{4}-\d{2}-\d{2})T((?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?)(Z|[+-](?:[01]\d|2[0-3]):?[0-5]\d)$/

/** `YYYY-MM-DD`, and a day that exists: one past the end of its month rolls over, so it no longer reads the same. */
const isDate = (text: string): boolean => {
  const day: Date = new Date(`${text}T00:00:00.000Z`)
  return dateMatch.test(text) && !Number.isNaN(day.getTime()) && day.toISOString().startsWith(text)
}

/** ISO 8601 with an offset, for a moment in the years 0000 to 9999. */
const isTimestamp = (text: string): boolean => {
  const found: RegExpMatchArray | null = text.match(timestampMatch)
  if (!found || !isDate(found[1])) {
    return false
  }
  const [, day, time, offset] = found
  const moment: Date = new Date(`${day}T${time}${offset.replace(/^([+-]\d{2})(\d{2})$/, '$1:$2')}`)
  return moment.toISOString().length === '2024-06-02T14:00:00.000Z'.length
}

const formats: Array<[textFormat, (text: string) => boolean]> = [
  ['date', isDate],
  ['timestamp', isTimestamp],
  ['uuid', text => /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(text)],
  ['email', text => /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(text)],
  ['url', text => /^https?:\/\/[^\s/?#]\S*$/i.test(text)]
]

/**
 * Find the format that every text has. Dates and timestamps are the ISO forms json-fs-query reads.
 * @param texts - The text values of a field.
 * @returns The format, or null when any text differs or there are none.
 */
const findFormat = (texts: Array<string>): textFormat | null => texts.length
  ? formats.find(([, matches]) => texts.every(matches))?.[0] ?? null
  : null

export default findFormat
