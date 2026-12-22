import detailToJsonSchema from './detailToJsonSchema'
import { descriptor } from './samples/descriptor'
import { descriptorDetail } from './samples/descriptorDetail'
import { descriptorMap } from './samples/descriptorMap'
import shapePointer from './shapePointer'

/** What a JSON Schema can't hold about one place in it. */
export type schemaNote = {
  /** For a shape, how many objects or arrays have it; for a key, how many of those have the key; for items, how many there are. */
  count: number,
  /** The key that tells the shapes at this place apart, and the values it has in each (`shape` is a JSON pointer). */
  discriminator?: { key: string, shapes: Array<{ shape: string, values: Array<string | number | boolean> }> },
}

/** A shape's JSON pointer: its `$ref` without the `#`. */
const pointerTo = (index: number): string => shapePointer(index).slice(1)

/** A key as part of a JSON pointer, where `~` and `/` are written `~0` and `~1`. */
const escapeKey = (key: number | string): string => String(key).replace(/~/g, '~0').replace(/\//g, '~1')

const detailNote = ({ count, discriminator }: descriptorDetail): schemaNote => discriminator
  ? { count, discriminator: { key: discriminator.key, shapes: discriminator.shapes.map(({ reference, values }) => ({ shape: pointerTo(reference), values: [...values] })) } }
  : { count }

const shapeNotes = ({ count, details, isArray }: descriptor, index: number): Array<[string, schemaNote]> => {
  const pointer: string = pointerTo(index)
  // Only the places toJsonSchema makes: an array has just its items, and a key JSON leaves out has none
  const placed: Array<[string, schemaNote]> = isArray
    ? details.filter(({ key }) => key === 0).map(detail => [`${pointer}/items`, detailNote(detail)])
    : details.filter(detail => detailToJsonSchema(detail)).map(detail => [`${pointer}/properties/${escapeKey(detail.key)}`, detailNote(detail)])
  return [[pointer, { count }], ...placed]
}

/**
 * Collect what toJsonSchema can't put in the schema: how often each shape and key was seen, and the key that tells several
 * shapes apart. Each note is under the JSON pointer of its place in the schema.
 * @example
 * toSchemaNotes(describeObjectMap([{ id: 1, name: 'Ada' }, { id: 2 }]))
 * // {
 * //   '/$defs/shape0': { count: 1 },
 * //   '/$defs/shape0/items': { count: 2 },
 * //   '/$defs/shape1': { count: 2 },
 * //   '/$defs/shape1/properties/id': { count: 2 },
 * //   '/$defs/shape1/properties/name': { count: 1 }
 * // }
 * @param descriptorMap - The same description the schema is made from.
 */
const toSchemaNotes = (descriptorMap: descriptorMap): Record<string, schemaNote> => Object.fromEntries(descriptorMap.flatMap(shapeNotes))

export default toSchemaNotes
