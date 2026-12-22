import describeNumbers from './describeNumbers'
import findFormat from './findFormat'
import findSmallSet from './findSmallSet'
import valueSummarySample, { textFormat, valueSummary } from './samples/valueSummary'

/**
 * Sum up a field's text and numbers, so something is known about them once the values are cleared. A field with a format
 * never lists its values, so emails and ids aren't copied.
 * @param values - The field's values, repeats included. Other types are ignored.
 * @param maxValues - The most different texts to list; 0 lists none.
 * @returns The summary, or null when there is nothing to say.
 */
const summarizeValues = (values: Array<any>, maxValues: number = 10): valueSummary | null => {
  const texts: Array<string> = values.filter(value => typeof value === 'string')
  const format: textFormat | null = findFormat(texts)
  const smallSet: Array<string> | null = format ? null : findSmallSet(texts, maxValues)
  const numbers = describeNumbers(values.filter(value => typeof value === 'number'))
  return format || smallSet || numbers ? { ...valueSummarySample, format, ...numbers, values: smallSet } : null
}

export default summarizeValues
