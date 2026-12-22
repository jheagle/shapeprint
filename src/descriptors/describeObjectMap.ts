import assignDescriptor from './assignDescriptor'
import checkClearValues from './checkClearValues'
import checkDescriptorComplete from './checkDescriptorComplete'
import describeObject, { describeableObject } from './describeObject'
import findCircularKeys from './findCircularKeys'
import findDiscriminator, { shapeObjects } from './findDiscriminator'
import findValues, { foundValue } from './findValues'
import groupByShape from './groupByShape'
import { descriptor } from './samples/descriptor'
import { descriptorDetail } from './samples/descriptorDetail'
import { descriptorMap } from './samples/descriptorMap'
import summarizeValues from './summarizeValues'

type describeObjectMapOptions = { mapLimit?: number, depthLimit?: number, keepValues?: boolean, maxValues?: number }

/** A value's descriptor with no values in it: merging many is slow when each merge compares every value so far. */
const describeWithoutValues = (value: describeableObject): descriptor => {
  const described: descriptor = describeObject(value)
  described.details.forEach((detail: descriptorDetail): void => { detail.value = [] })
  return described
}

/** The values a found object or array has at a key (an array's items are all at key 0). */
const valuesAt = ({ value, isArray, types }: foundValue, key: number | string): Array<any> => {
  if (isArray && key === 0) {
    return [...value]
  }
  return types.has(key) ? [value[key]] : []
}

/**
 * Trace out the entire object including nested objects, producing a flat descriptorMap - see the
 * {@link module:objectDescriptors} module description for what a descriptor represents and why it's flat. This is
 * the main entry point into this module: start here to describe a real object/array before comparing, merging, or
 * inspecting its structure with the other functions in this module.
 * @example
 * describeObjectMap({ name: 'example', tags: ['a', 'b'] })
 * // [
 * //   { index: 0, details: [...], length: 2, keys: ['name', 'tags'], references: [1], isArray: false, complete: true },
 * //   { index: 1, details: [...], length: 2, keys: [0], references: [], isArray: true, complete: true }
 * // ]
 * // descriptorMap[0] describes the top-level object; its 'tags' property is a reference (references: [1]) to
 * // descriptorMap[1], which separately describes that nested array. descriptorMap[1]'s own `length` (2) reflects
 * // the array's actual length, but `keys` has only one entry (0) since both elements share the same type
 * // ('string') and are described together by a single, representative descriptorDetail.
 *
 * A field can have several shapes, listed in its `objectReferences`: a list of `{ type, commits }` and `{ type, body }`
 * objects has two. When one object's keys are all in the other they are one shape instead, with the rest optional.
 * Different fields point to the same shape only when its keys and types are the same. When one key tells a field's shapes
 * apart, its `discriminator` names it. A detail's `summary` keeps the format, range or few values of its text and numbers.
 * @param object - The real object or array to describe.
 * @param options
 * @param options.mapLimit - Stop describing further nested references once the map reaches
 * this many descriptors - a safety limit for extremely large or deeply-referenced structures.
 * @param options.depthLimit - How many levels of nested objects/arrays to describe; `-1` means no
 * limit, `0` describes only the top level, etc.
 * @param options.keepValues - By default, each detail's actual values are cleared once its
 * descriptor is complete (to save memory) - set true to keep them.
 * @param options.maxValues - The most different texts a detail's `summary` may list; 0 lists none.
 */
const describeObjectMap = (object: describeableObject, {
  mapLimit = 1000000000,
  depthLimit = -1,
  keepValues = false,
  maxValues = 10
}: describeObjectMapOptions = {}): descriptorMap => {
  const found: Array<foundValue> = findValues(object, depthLimit)
  const circularKeys: Array<Set<number | string>> = findCircularKeys(found)
  const groupOf: Array<number> = groupByShape(found)
  const members: Map<number, Array<number>> = new Map()
  groupOf.forEach((group, position) => {
    if (!members.has(group)) {
      members.set(group, [])
    }
    members.get(group).push(position)
  })

  const descriptorMap: descriptorMap = []
  const indexes: Map<number, number> = new Map()
  // Number a group's shape the first time it is reached; undefined once the map is full
  const describeGroup = (group: number): number | undefined => {
    if (indexes.has(group) || (descriptorMap.length && descriptorMap.length >= mapLimit)) {
      return indexes.get(group)
    }
    const index: number = descriptorMap.length
    indexes.set(group, index)
    descriptorMap[index] = Object.assign(
      members.get(group).map(position => describeWithoutValues(found[position].value)).reduce((merged, next) => assignDescriptor(merged, next)),
      { index }
    )
    descriptorMap[index].details.forEach((detail: descriptorDetail): void => {
      const values: Array<any> = members.get(group).flatMap(position => valuesAt(found[position], detail.key))
      detail.value = [...new Set(values)]
      detail.summary = summarizeValues(values, maxValues)
      const nested: Array<number> = members.get(group).flatMap(position => found[position].nested.get(detail.key) ?? [])
      detail.circular = members.get(group).some(position => circularKeys[position].has(detail.key))
      const shapes: Array<shapeObjects> = []
      const nestedGroups: Set<number> = new Set(nested.map(position => groupOf[position]))
      const nestedObjects: Map<number, Array<any>> = new Map([...nestedGroups].map((nestedGroup): [number, Array<any>] => [nestedGroup, []]))
      new Set(nested).forEach(position => nestedObjects.get(groupOf[position]).push(found[position].value))
      nestedGroups.forEach((nestedGroup: number): void => {
        const reference: number | undefined = describeGroup(nestedGroup)
        if (typeof reference === 'undefined') {
          return
        }
        if (found[nestedGroup].isArray) {
          detail.arrayReference = reference
        } else {
          detail.objectReferences.push(reference)
          shapes.push({ reference, objects: nestedObjects.get(nestedGroup) })
        }
      })
      // Shapes left out by mapLimit could share its values, so then there is no telling
      const objectGroups: Array<number> = [...nestedGroups].filter(nestedGroup => !found[nestedGroup].isArray)
      detail.discriminator = shapes.length === objectGroups.length ? findDiscriminator(shapes) : null
    })
    descriptorMap[index] = checkClearValues(checkDescriptorComplete(descriptorMap[index]), keepValues)
    return index
  }
  describeGroup(0)
  return descriptorMap
}

export default describeObjectMap
