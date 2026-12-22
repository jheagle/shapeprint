export type numberSummary = { integer: boolean, minimum: number, maximum: number }

/**
 * Describe a field's numbers: whether all are whole, and the smallest and largest. NaN and the infinities are left out of
 * the smallest and largest, but they aren't whole numbers.
 * @param numbers - The number values of a field.
 * @returns The description, or null when there is no finite number.
 */
const describeNumbers = (numbers: Array<number>): numberSummary | null => {
  const finite: Array<number> = numbers.filter(Number.isFinite)
  return finite.length
    ? {
        integer: numbers.every(Number.isInteger),
        minimum: finite.reduce((least, number) => Math.min(least, number)),
        maximum: finite.reduce((most, number) => Math.max(most, number))
      }
    : null
}

export default describeNumbers
