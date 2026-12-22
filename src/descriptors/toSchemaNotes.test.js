import { circularObject, jsonDom, linkedList } from 'test-filesystem'
import describeObjectMap from './describeObjectMap'
import toJsonSchema from './toJsonSchema'
import toSchemaNotes from './toSchemaNotes'

const notesOf = data => toSchemaNotes(describeObjectMap(data))

/** Follow a JSON pointer, as RFC 6901 describes. */
const resolve = (schema, pointer) => pointer.split('/').slice(1)
  .map(part => part.replace(/~1/g, '/').replace(/~0/g, '~'))
  .reduce((part, key) => part[key], schema)

describe('toSchemaNotes', () => {
  test('counts each shape, its keys and the items', () => {
    expect(notesOf([{ id: 1, name: 'Ada' }, { id: 2 }])).toEqual({
      '/$defs/shape0': { count: 1 },
      '/$defs/shape0/items': { count: 2 },
      '/$defs/shape1': { count: 2 },
      '/$defs/shape1/properties/id': { count: 2 },
      '/$defs/shape1/properties/name': { count: 1 }
    })
  })

  test('names the key that tells shapes apart, with pointers to the shapes', () => {
    const events = [{ type: 'push', commits: 3 }, { type: 'comment', body: 'hi' }, { type: 'push', commits: 1 }]
    expect(notesOf(events)['/$defs/shape0/items']).toEqual({
      count: 3,
      discriminator: { key: 'type', shapes: [{ shape: '/$defs/shape1', values: ['push'] }, { shape: '/$defs/shape2', values: ['comment'] }] }
    })
  })

  test('escapes a key that has ~ or / in it', () => {
    expect(Object.keys(notesOf({ 'a/b~c': 1 }))).toContain('/$defs/shape0/properties/a~1b~0c')
  })

  test('every pointer leads to a place in the schema, and every place has a note', () => {
    [circularObject, linkedList, jsonDom, [], {}, { gone: undefined, run: () => {}, 'a/b': [1], '~1': {}, '': 1 }].forEach(data => {
      const map = describeObjectMap(data)
      const schema = toJsonSchema(map)
      const notes = toSchemaNotes(map)
      Object.keys(notes).forEach(pointer => expect(resolve(schema, pointer)).toEqual(expect.any(Object)))
      const places = Object.values(schema.$defs).reduce((sum, { properties = {}, items }) => sum + 1 + Object.keys(properties).length + (items ? 1 : 0), 0)
      expect(Object.keys(notes)).toHaveLength(places)
    })
  })
})
