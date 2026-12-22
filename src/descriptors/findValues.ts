import { emptyObject, isCloneable, isInstanceObject, objectKeys } from 'si-funciona'

export type foundValue = {
  value: any,
  isArray: boolean,
  /** The types seen at each key (an array's items all count as key 0); null adds none, since it fits any type. */
  types: Map<number | string, Set<string>>,
  /** The positions, in the list of found values, of the objects and arrays at each key. */
  nested: Map<number | string, Array<number>>,
}

/** What a value counts as when comparing types: arrays and objects differ, although typeof calls both 'object'. */
const typeOf = (value: any): string => Array.isArray(value) ? 'array' : typeof value

/** Whether a value has a shape of its own to describe. */
const hasShape = (value: any): boolean => isCloneable(value) && !emptyObject(value) && !isInstanceObject(value)

/**
 * Find an object or array and everything nested in it, each value once, however many times (or in whatever circle)
 * it is reached. Nearest first, so a depth limit counts the shortest way to each value.
 * @param object - The object or array to start from; it is the first in the list.
 * @param depthLimit - How many levels down to look; -1 for all of them.
 */
const findValues = (object: any, depthLimit: number = -1): Array<foundValue> => {
  const found: Array<foundValue> = []
  const positions: Map<any, number> = new Map()
  const depths: Array<number> = []
  const add = (value: any, depth: number): number => {
    positions.set(value, found.length)
    depths.push(depth)
    return found.push({ value, isArray: Array.isArray(value), types: new Map(), nested: new Map() }) - 1
  }
  add(object, 0)
  for (let position = 0; position < found.length; ++position) {
    const { value, isArray, types, nested } = found[position]
    objectKeys(value).forEach((ownKey: number | string): void => {
      const key: number | string = isArray && typeof ownKey === 'number' ? 0 : ownKey
      const item: any = value[ownKey]
      const keyTypes: Set<string> = types.get(key) ?? new Set()
      types.set(key, item === null ? keyTypes : keyTypes.add(typeOf(item)))
      if (hasShape(item) && depths[position] !== depthLimit) {
        const keyNested: Array<number> = nested.get(key) ?? []
        keyNested.push(positions.get(item) ?? add(item, depths[position] + 1))
        nested.set(key, keyNested)
      }
    })
  }
  return found
}

export default findValues
