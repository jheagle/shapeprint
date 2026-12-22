import { descriptorDetail } from './samples/descriptorDetail'
import { jsonSchema } from './samples/jsonSchema'
import { textFormat } from './samples/valueSummary'
import shapePointer from './shapePointer'

const formatNames: Record<textFormat, string> = { date: 'date', timestamp: 'date-time', uuid: 'uuid', email: 'email', url: 'uri' }

/** The JSON types of the values that have no shape to refer to. */
const plainTypes = ({ type, nullable, summary, empty, isReference, arrayReference, objectReferences }: descriptorDetail): Set<string> => {
  const hasArrayShape: boolean = typeof arrayReference === 'number'
  // A depth or map limit can leave a nested value out, and then it may be either
  const unknown: boolean = isReference && !hasArrayShape && !objectReferences.length
  const numberType: string = type.includes('number') && !summary?.integer ? 'number' : 'integer'
  const found: Array<[string, boolean]> = [
    ['string', type.includes('string')],
    [numberType, type.includes('number') || type.includes('bigint')],
    ['boolean', type.includes('boolean')],
    ['array', unknown || (empty.includes('array') && !hasArrayShape)],
    ['object', unknown || (empty.includes('object') && !objectReferences.length)],
    ['null', nullable]
  ]
  return new Set(found.filter(([, present]) => present).map(([name]) => name))
}

/**
 * Turn a detail into the JSON Schema of its values.
 * @param detail - The detail, from a descriptorMap.
 * @param limits - Whether to hold values to the numbers' range and the few texts that were seen.
 * @returns The schema; null when JSON leaves all the values out (undefined, functions and symbols).
 */
const detailToJsonSchema = (detail: descriptorDetail, limits: boolean = false): jsonSchema | null => {
  const { type, summary, empty, isInstance, arrayReference, objectReferences } = detail
  if (isInstance && type.includes('object')) {
    // An instance turns into JSON its own way (a Date becomes text), so anything goes; a function is left out
    return {}
  }
  const types: Set<string> = plainTypes(detail)
  const plain: jsonSchema = {}
  const choices: Array<jsonSchema> = []
  if (summary?.format) {
    plain.format = formatNames[summary.format]
  }
  if (limits && typeof summary?.minimum === 'number' && !type.includes('bigint')) {
    Object.assign(plain, { minimum: summary.minimum, maximum: summary.maximum })
  }
  if (limits && summary?.values) {
    // enum holds for every type, so the text needs a choice of its own when there is more than text and null
    if ([...types].every(name => name === 'string' || name === 'null')) {
      plain.enum = [...summary.values, ...(types.has('null') ? [null] : [])]
    } else {
      types.delete('string')
      choices.push({ type: 'string', enum: [...summary.values] })
    }
  }
  if (types.size) {
    choices.unshift({ type: types.size > 1 ? [...types] : [...types][0], ...plain })
  }
  choices.push(...[...objectReferences, arrayReference].filter(index => typeof index === 'number').map(index => ({ $ref: shapePointer(index) })))
  if (objectReferences.length && empty.includes('object')) {
    choices.push({ type: 'object', maxProperties: 0 })
  }
  if (!choices.length) {
    return null
  }
  return choices.length > 1 ? { anyOf: choices } : choices[0]
}

export default detailToJsonSchema
