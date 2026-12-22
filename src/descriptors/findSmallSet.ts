/**
 * Find the few different texts a field has, such as a status. They must repeat (each is seen twice on average), or a
 * short list of names would look like one.
 * @param texts - The text values of a field, repeats included.
 * @param maxValues - The most different texts there may be; 0 finds none.
 * @returns The different texts, in the order first seen, or null.
 */
const findSmallSet = (texts: Array<string>, maxValues: number = 10): Array<string> | null => {
  const values: Set<string> = new Set(texts)
  return values.size > 0 && values.size <= maxValues && values.size * 2 <= texts.length ? [...values] : null
}

export default findSmallSet
