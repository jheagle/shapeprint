import Ajv from 'ajv/dist/2020'
import { circularObject, jsonDom, linkedList } from 'test-filesystem'
import describeObjectMap from './describeObjectMap'
import toJsonSchema from './toJsonSchema'

const schemaOf = (data, options) => toJsonSchema(describeObjectMap(data), options)
const validator = schema => new Ajv({ strict: false, validateFormats: false }).compile(schema)
const itemOf = (values, options) => schemaOf(values, options).$defs.shape0.items

describe('toJsonSchema', () => {
  test('describes a flat object', () => {
    expect(schemaOf({ id: 1, name: 'Ada', admin: true, note: null })).toEqual({
      $schema: 'https://json-schema.org/draft/2020-12/schema',
      $ref: '#/$defs/shape0',
      $defs: {
        shape0: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            name: { type: 'string' },
            admin: { type: 'boolean' },
            note: { type: 'null' }
          },
          required: ['id', 'name', 'admin', 'note']
        }
      }
    })
  })

  test('the data fits its own schema, and changed data does not', () => {
    const order = { id: 1, items: [{ sku: 'A1', qty: 2 }, { sku: 'B1', qty: 1, note: null }], user: { name: 'Ada' } }
    const fits = validator(schemaOf(order))
    expect(fits(order)).toBe(true)
    expect(fits({ ...order, extra: 1 })).toBe(true)
    expect(fits({ ...order, id: 'one' })).toBe(false)
    expect(fits({ ...order, user: {} })).toBe(false)
    expect(fits({ ...order, items: [{ sku: 'A1' }] })).toBe(false)
    expect(fits({ ...order, items: { sku: 'A1', qty: 2 } })).toBe(false)
  })

  test('a field with several shapes takes any of them', () => {
    const events = [{ type: 'push', commits: 3 }, { type: 'comment', body: 'hi' }]
    expect(itemOf(events)).toEqual({ anyOf: [{ $ref: '#/$defs/shape1' }, { $ref: '#/$defs/shape2' }] })
    const fits = validator(schemaOf(events))
    expect(fits(events)).toBe(true)
    expect(fits([{ type: 'push' }])).toBe(false)
  })

  test('shapes that contain themselves work', () => {
    const tree = { name: 'top', children: [{ name: 'leaf', children: [] }] }
    const fits = validator(schemaOf(tree))
    expect(fits(tree)).toBe(true)
    expect(fits({ name: 'top', children: [{ name: 'middle', children: [{ name: 1, children: [] }] }] })).toBe(false)
    ;[circularObject, linkedList, jsonDom].forEach(data => expect(() => validator(schemaOf(data))).not.toThrow())
  })

  test('an empty value fits beside a filled one', () => {
    const data = [{ a: {} }, { a: { b: 1 } }, { a: [] }]
    const fits = validator(schemaOf(data))
    expect(fits(data)).toBe(true)
    expect(fits([{ a: { c: 1 } }])).toBe(false)
    expect(schemaOf({ a: [], b: {} }).$defs.shape0.properties).toEqual({ a: { type: 'array' }, b: { type: 'object' } })
    expect(schemaOf([]).$defs.shape0).toEqual({ type: 'array' })
  })

  test('has the format, by its JSON Schema name', () => {
    expect(itemOf(['2024-01-02', null])).toEqual({ type: ['string', 'null'], format: 'date' })
    expect(itemOf(['2024-01-02T10:00:00Z']).format).toBe('date-time')
    expect(itemOf(['https://example.com']).format).toBe('uri')
  })

  test('limits: true adds the range and the few values that were seen', () => {
    const limits = { limits: true }
    expect(itemOf([1.5, 3], limits)).toEqual({ type: 'number', minimum: 1.5, maximum: 3 })
    expect(itemOf(['a', 'a', null], limits)).toEqual({ type: ['string', 'null'], enum: ['a', null] })
    expect(itemOf(['a', 'a', 5], limits)).toEqual({ anyOf: [{ type: 'integer', minimum: 5, maximum: 5 }, { type: 'string', enum: ['a'] }] })
  })

  test('without limits, new data may go past what was seen', () => {
    expect(itemOf([1, 3])).toEqual({ type: 'integer' })
    expect(itemOf(['a', 'a', 5])).toEqual({ type: ['string', 'integer'] })
    const orders = [{ id: 1, state: 'open' }, { id: 2, state: 'open' }]
    const next = [{ id: 3, state: 'closed' }]
    expect(validator(schemaOf(orders))(next)).toBe(true)
    expect(validator(schemaOf(orders, { limits: true }))(next)).toBe(false)
  })

  test('describes the data as JSON writes it', () => {
    const data = { when: new Date(0), gone: undefined, run: () => {}, list: [undefined, 1] }
    const schema = schemaOf(data)
    expect(schema.$defs.shape0.properties).toEqual({ when: {}, list: { $ref: '#/$defs/shape1' } })
    expect(schema.$defs.shape0.required).toEqual(['when', 'list'])
    expect(validator(schema)(JSON.parse(JSON.stringify(data)))).toBe(true)
  })

  test('a nested value that depthLimit leaves out may be an array or an object', () => {
    expect(toJsonSchema(describeObjectMap({ a: { b: 1 } }, { depthLimit: 0 })).$defs.shape0.properties.a).toEqual({ type: ['array', 'object'] })
  })
})
