import { discriminator } from './samples/descriptorDetail'

/** The objects a field has of one shape, and that shape's position in the descriptorMap. */
export type shapeObjects = { reference: number, objects: Array<any> }

/** The different values at a key, or null when an object lacks the key or holds something else than text, a number or a boolean. */
const valuesOf = (objects: Array<any>, key: string): Set<any> | null => {
  const values: Set<any> = new Set()
  for (const object of objects) {
    if (!['string', 'number', 'boolean'].includes(typeof object[key])) {
      return null
    }
    values.add(object[key])
  }
  return values
}

/**
 * Find the key that tells a field's shapes apart, such as `type`: every object has it, and no value appears in two
 * shapes. An id does that too, so the values must also repeat: each shape has just one, or each is seen twice on average.
 * Of several such keys, the one with the fewest values is used, then the first.
 * @param shapes - The field's objects, by shape.
 * @returns The key, and its values for each shape; null when there is no such key, or only one shape.
 */
const findDiscriminator = (shapes: Array<shapeObjects>): discriminator | null => {
  if (shapes.length < 2) {
    return null
  }
  const total: number = shapes.reduce((sum, { objects }) => sum + objects.length, 0)
  let fewest: number = Infinity
  let found: discriminator | null = null
  for (const key of Object.keys(shapes[0].objects[0])) {
    const values: Array<Set<any> | null> = shapes.map(({ objects }) => valuesOf(objects, key))
    if (values.includes(null)) {
      continue
    }
    const count: number = values.reduce((sum, shapeValues) => sum + shapeValues.size, 0)
    const apart: boolean = new Set(values.flatMap(shapeValues => [...shapeValues])).size === count
    const repeats: boolean = count < total && count <= Math.max(shapes.length, total / 2)
    if (apart && repeats && count < fewest) {
      fewest = count
      found = { key, shapes: shapes.map(({ reference }, index) => ({ reference, values: [...values[index]] })) }
    }
  }
  return found
}

export default findDiscriminator
