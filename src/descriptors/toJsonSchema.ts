import detailToJsonSchema from './detailToJsonSchema'
import { descriptor } from './samples/descriptor'
import { descriptorDetail } from './samples/descriptorDetail'
import { descriptorMap } from './samples/descriptorMap'
import { jsonSchema } from './samples/jsonSchema'
import shapePointer from './shapePointer'

type toJsonSchemaOptions = { limits?: boolean }

/** JSON has no such values: it leaves their keys out, and turns them into null in an array. */
const canBeMissing = ({ type }: descriptorDetail): boolean => ['undefined', 'function', 'symbol'].some(name => type.includes(name))

const arraySchema = ({ details }: descriptor, limits: boolean): jsonSchema => {
  const items: descriptorDetail | undefined = details.find(({ key }) => key === 0)
  return items
    ? { type: 'array', items: detailToJsonSchema({ ...items, nullable: items.nullable || canBeMissing(items) }, limits) }
    : { type: 'array' }
}

const objectSchema = ({ details }: descriptor, limits: boolean): jsonSchema => {
  const schemas: Array<[descriptorDetail, jsonSchema | null]> = details.map(detail => [detail, detailToJsonSchema(detail, limits)])
  const required: Array<string> = details.filter(detail => !detail.optional && !canBeMissing(detail)).map(({ key }) => String(key))
  return {
    type: 'object',
    properties: Object.fromEntries(schemas.filter(([, schema]) => schema).map(([{ key }, schema]) => [key, schema])),
    ...(required.length ? { required } : {})
  }
}

/**
 * Turn a description into a JSON Schema (draft 2020-12) that the described data fits, as JSON. Each shape is an entry in
 * `$defs`, `shape0` being the whole, so shapes that contain themselves work. Keys that weren't seen are allowed.
 *
 * Describe the data without a `mapLimit`: a shape it leaves out can't be in the schema.
 * @example
 * toJsonSchema(describeObjectMap({ id: 1 }))
 * // {
 * //   $schema: 'https://json-schema.org/draft/2020-12/schema',
 * //   $ref: '#/$defs/shape0',
 * //   $defs: { shape0: { type: 'object', properties: { id: { type: 'integer', minimum: 1, maximum: 1 } }, required: ['id'] } }
 * // }
 * @param descriptorMap - The description, from describeObjectMap.
 * @param options
 * @param options.limits - By default, numbers must be in the range that was seen, and text that had a few values must be
 * one of them. Set false when new data may differ.
 */
const toJsonSchema = (descriptorMap: descriptorMap, { limits = true }: toJsonSchemaOptions = {}): jsonSchema => ({
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $ref: shapePointer(0),
  $defs: Object.fromEntries(descriptorMap.map((shape, index) => [
    shapePointer(index).split('/').pop(),
    shape.isArray ? arraySchema(shape, limits) : objectSchema(shape, limits)
  ]))
})

export default toJsonSchema
