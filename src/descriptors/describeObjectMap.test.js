import assignDescriptor from './assignDescriptor'
import cloneDescriptor from './cloneDescriptor'
import describeObjectMap from './describeObjectMap'
import descriptorMapSample from './samples/descriptorMap'
import describeObject from './describeObject'
import mappedDescriptorMap from './samples/mappedDescriptorMap'
import {
  circularObject,
  deepReferenceObject,
  domItem,
  jsonDom,
  linkedList,
  multiReferenceObject,
  nodeTree
} from 'test-filesystem'

/** Only describeObjectMap adds summaries, so they are left out to compare with describeObject. */
const withoutSummaries = map => map.map(shape => ({ ...shape, details: shape.details.map(detail => ({ ...detail, summary: null })) }))

describe('describeObjectMap', () => {
  test('can produce structure matching sample with single string detail', () => {
    expect(describeObjectMap({ keyName: '' }, { keepValues: true }))
      .toEqual(descriptorMapSample)
  })

  test('can produce structure similar to sample mapped sample', () => {
    const descriptor = describeObject({ keyName: '' })
    const result = describeObjectMap(descriptor)
    expect(result)
      .toEqual(mappedDescriptorMap)
  })

  test('object with self reference can be described', () => {
    const selfItem = { name: 'self', self: null }
    selfItem.self = selfItem
    expect(describeObjectMap(selfItem)).toEqual([
      {
        index: 0,
        details: [
          {
            index: 0,
            key: 'name',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'self',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 2,
        count: 1,
        keys: ['name', 'self'],
        references: [1],
        isArray: false,
        complete: true
      }
    ])
  })

  test('able to describe and map linked list object with circular references', () => {
    expect(describeObjectMap(linkedList)).toEqual([
      {
        index: 0,
        details: [
          {
            index: 0,
            key: 'name',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 3,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'prev',
            type: ['object'],
            value: [],
            nullable: true,
            optional: false,
            count: 3,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 2,
            key: 'next',
            type: ['object'],
            value: [],
            nullable: true,
            optional: false,
            count: 3,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 3,
        count: 3,
        keys: ['name', 'prev', 'next'],
        references: [1, 2],
        isArray: false,
        complete: true
      }
    ])
  })

  test('able to describe and map node tree object with circular references', () => {
    expect(describeObjectMap(nodeTree)).toEqual([
      {
        index: 0,
        details: [
          {
            index: 0,
            key: 'name',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 4,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'parent',
            type: ['object'],
            value: [],
            nullable: true,
            optional: false,
            count: 4,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 2,
            key: 'children',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 4,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: 1,
            objectReferences: [],
            empty: ['array'],
            discriminator: null,
            summary: null
          }
        ],
        length: 3,
        count: 4,
        keys: ['name', 'parent', 'children'],
        references: [1, 2],
        isArray: false,
        complete: true
      },
      {
        index: 1,
        details: [
          {
            index: 0,
            key: 0,
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 3,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 2,
        count: 2,
        keys: [0],
        references: [0],
        isArray: true,
        complete: true
      }
    ])
  })

  test('object with empty nested array or object can link to reference', () => {
    expect(describeObjectMap(jsonDom)).toEqual([
      {
        index: 0,
        details: [
          {
            index: 0,
            key: 'tagName',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'attributes',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [1],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 2,
            key: 'element',
            type: ['object'],
            value: [],
            nullable: true,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 3,
            key: 'eventListeners',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: ['object'],
            discriminator: null,
            summary: null
          },
          {
            index: 4,
            key: 'parentItem',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: ['object'],
            discriminator: null,
            summary: null
          },
          {
            index: 5,
            key: 'children',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: ['array'],
            discriminator: null,
            summary: null
          },
          {
            index: 6,
            key: 'axis',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 7,
        count: 1,
        keys: [
          'tagName',
          'attributes',
          'element',
          'eventListeners',
          'parentItem',
          'children',
          'axis'
        ],
        references: [1],
        isArray: false,
        complete: true
      },
      {
        index: 1,
        details: [
          {
            index: 0,
            key: 'style',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: ['object'],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'className',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 1,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 2,
        count: 1,
        keys: ['style', 'className'],
        references: [],
        isArray: false,
        complete: true
      }
    ])
  })

  test('ensure domItem with child items can be mapped, the children with more keys as their own shape', () => {
    const map = describeObjectMap(domItem)
    const itemKeys = ['attributes', 'axis', 'children', 'element', 'eventListeners', 'parentItem', 'tagName']
    expect(map.map(({ isArray, keys }) => isArray ? 'array' : [...keys].sort())).toEqual([
      'array',
      itemKeys,
      ['className', 'style'],
      'array',
      [...itemKeys, 'hasShip', 'isHit', 'point'].sort(),
      ['style']
    ])
    const references = map.map(({ details }) => details
      .filter(({ isReference }) => isReference)
      .map(({ key, arrayReference, objectReferences }) => [key, arrayReference ?? objectReferences]))
    expect(references).toEqual([[[0, [1]]], [['attributes', [2]], ['children', 3]], [], [[0, [4]]], [['attributes', [5]]], []])
    expect(map.every(({ complete, details }) => complete && details.every(detail => !detail.optional && !detail.circular))).toBe(true)
  })

  test('object with nested instance will not declare as reference', () => {
    const instanceObject = { one: 'first', instance: Object.create({ two: 'second' }) }
    expect(describeObjectMap(instanceObject)).toEqual([{
      index: 0,
      details: [
        {
          index: 0,
          key: 'one',
          type: ['string'],
          value: [],
          nullable: false,
          optional: false,
          count: 1,
          circular: false,
          isReference: false,
          isInstance: false,
          arrayReference: null,
          objectReferences: [],
          empty: [],
          discriminator: null,
          summary: null
        },
        {
          index: 1,
          key: 'instance',
          type: ['object'],
          value: [],
          nullable: false,
          optional: false,
          count: 1,
          circular: false,
          isReference: false,
          isInstance: true,
          arrayReference: null,
          objectReferences: [],
          empty: [],
          discriminator: null,
          summary: null
        }
      ],
      length: 2,
      count: 1,
      keys: ['one', 'instance'],
      references: [],
      isArray: false,
      complete: true
    }])
  })

  test('object checked from middle instead of top of node tree', () => {
    const childNode = nodeTree.children[0]
    expect(describeObjectMap(childNode)).toEqual([
      {
        index: 0,
        details: [
          {
            index: 0,
            key: 'name',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 4,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'parent',
            type: ['object'],
            value: [],
            nullable: true,
            optional: false,
            count: 4,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 2,
            key: 'children',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 4,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: 1,
            objectReferences: [],
            empty: ['array'],
            discriminator: null,
            summary: null
          }
        ],
        length: 3,
        count: 4,
        keys: ['name', 'parent', 'children'],
        references: [1, 2],
        isArray: false,
        complete: true
      },
      {
        index: 1,
        details: [
          {
            index: 0,
            key: 0,
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 3,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 1, // of the array nearest the start: this node's own children
        count: 2,
        keys: [0],
        references: [0],
        isArray: true,
        complete: true
      }
    ])
  })

  test('multiple circular reference object will complete from top', () => {
    expect(describeObjectMap(circularObject)).toEqual([
      {
        index: 0,
        details: [
          {
            index: 0,
            key: 'name',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 7,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'parent',
            type: ['object'],
            value: [],
            nullable: true,
            optional: false,
            count: 7,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 2,
            key: 'body',
            type: ['object'],
            value: [],
            nullable: false,
            optional: true,
            count: 1,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 3,
            key: 'head',
            type: ['object'],
            value: [],
            nullable: false,
            optional: true,
            count: 1,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 4,
            key: 'children',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 7,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: 1,
            objectReferences: [],
            empty: ['array'],
            discriminator: null,
            summary: null
          }
        ],
        length: 5,
        count: 7,
        keys: ['name', 'parent', 'body', 'head', 'children'],
        references: [1, 2, 3, 4],
        isArray: false,
        complete: true
      },
      {
        index: 1,
        details: [
          {
            index: 0,
            key: 0,
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 6,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 2,
        count: 3,
        keys: [0],
        references: [0],
        isArray: true,
        complete: true
      }
    ])
  })

  test('multiple circular reference object will complete from middle', () => {
    expect(describeObjectMap(circularObject.body)).toEqual([
      {
        index: 0,
        details: [
          {
            index: 0,
            key: 'name',
            type: ['string'],
            value: [],
            nullable: false,
            optional: false,
            count: 7,
            circular: false,
            isReference: false,
            isInstance: false,
            arrayReference: null,
            objectReferences: [],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 1,
            key: 'parent',
            type: ['object'],
            value: [],
            nullable: true,
            optional: false,
            count: 7,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 2,
            key: 'children',
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 7,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: 1,
            objectReferences: [],
            empty: ['array'],
            discriminator: null,
            summary: null
          },
          {
            index: 3,
            key: 'body',
            type: ['object'],
            value: [],
            nullable: false,
            optional: true,
            count: 1,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          },
          {
            index: 4,
            key: 'head',
            type: ['object'],
            value: [],
            nullable: false,
            optional: true,
            count: 1,
            circular: false,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 5,
        count: 7,
        keys: ['name', 'parent', 'children', 'body', 'head'],
        references: [1, 2, 3, 4],
        isArray: false,
        complete: true
      },
      {
        index: 1,
        details: [
          {
            index: 0,
            key: 0,
            type: ['object'],
            value: [],
            nullable: false,
            optional: false,
            count: 6,
            circular: true,
            isReference: true,
            isInstance: false,
            arrayReference: null,
            objectReferences: [0],
            empty: [],
            discriminator: null,
            summary: null
          }
        ],
        length: 2,
        count: 3,
        keys: [0],
        references: [0],
        isArray: true,
        complete: true
      }
    ])
  })
})

describe('describeObjectMap; with mapLimit', () => {
  test('will limit a map to one which is the same as a single descriptor within an array', () => {
    const result = describeObjectMap(multiReferenceObject, { mapLimit: 1 })
    expect(withoutSummaries(result)).toEqual([describeObject(multiReferenceObject)])
    expect(result.length).toBe(1)
  })

  test('will limit a map to two, capturing the original and one reference object', () => {
    expect(describeObjectMap(multiReferenceObject, { mapLimit: 2 }).length).toBe(2)
  })

  test('will limit a map to four, capturing three of the references', () => {
    expect(describeObjectMap(multiReferenceObject, { mapLimit: 4 }).length).toBe(4)
  })

  test('will limit a map by five which is the same as all references', () => {
    const fullyMapped = describeObjectMap(multiReferenceObject)
    const limitFive = describeObjectMap(multiReferenceObject, { mapLimit: 5 })
    expect(fullyMapped).toEqual(limitFive)
  })
})

describe('describeObjectMap; with depthLimit', () => {
  test('with depth limit zero will be the same as single descriptor within an array', () => {
    const result = describeObjectMap(deepReferenceObject, { depthLimit: 0 })
    expect(withoutSummaries(result)).toEqual([describeObject(deepReferenceObject)])
    expect(result.length).toBe(1)
  })

  test('with depth limit one will only include main descriptor and one nested object', () => {
    expect(describeObjectMap(deepReferenceObject, { depthLimit: 1 }).length).toBe(2)
  })

  test('with depth limit two will not include the array on depth of four', () => {
    expect(describeObjectMap(deepReferenceObject, { depthLimit: 2 }).length).toBe(4)
  })

  test('with depth limit three is the max depth of this object so it should result in the same as no limit', () => {
    const result = describeObjectMap(deepReferenceObject, { depthLimit: 3 })
    expect(result.length).toBe(5)
    expect(result).toEqual(describeObjectMap(deepReferenceObject))
  })
})

describe('describeObjectMap; arrays of objects (DNP-4)', () => {
  // GitHub's pull requests have labels: { id, name, ... }; the labels array was mistaken for the pull requests array
  const pullRequests = [{ id: 1, labels: [] }, { id: 2, labels: [{ id: 9, name: 'bug' }] }]

  test('an array of objects is not mistaken for another array of differently-shaped objects', () => {
    const result = describeObjectMap(pullRequests)
    const pullRequest = result[result[0].details[0].objectReferences[0]]
    const labels = pullRequest.details.find(detail => detail.key === 'labels')
    expect(labels.arrayReference).not.toBe(0)
    const labelsArray = result[labels.arrayReference]
    expect(labelsArray.isArray).toBe(true)
    expect(result[labelsArray.details[0].objectReferences[0]].keys).toEqual(['id', 'name'])
  })

  test('the outer objects keep only their own keys, all required', () => {
    const result = describeObjectMap(pullRequests)
    const pullRequest = result[result[0].details[0].objectReferences[0]]
    expect(pullRequest.keys).toEqual(['id', 'labels'])
    expect(pullRequest.details.every(detail => !detail.optional)).toBe(true)
    expect(result.length).toBe(4)
  })

  test('arrays of the same shape of object still share one descriptor', () => {
    const result = describeObjectMap({ owners: [{ id: 1, login: 'a' }], members: [{ id: 2, login: 'b' }] })
    expect(result[0].details[0].arrayReference).toBe(result[0].details[1].arrayReference)
    expect(result.length).toBe(3)
  })
})

describe('describeObjectMap; fields with several shapes (DNP-5)', () => {
  /** A field's shapes as lists of keys, optional ones marked: [['type', 'commits?']]. */
  const shapesOf = (map, detail) => detail.objectReferences.map(index => map[index].details.map(({ key, optional }) => `${key}${optional ? '?' : ''}`))
  const detailOf = (map, key, index = 0) => map[index].details.find(detail => detail.key === key)
  /** The shapes of the items of a top-level list. */
  const itemShapes = (map, key) => shapesOf(map, map[detailOf(map, key).arrayReference].details[0])

  test('items that each have a key the other lacks are two shapes', () => {
    const map = describeObjectMap({ events: [{ type: 'push', commits: 3 }, { type: 'comment', body: 'hi' }] })
    expect(itemShapes(map, 'events')).toEqual([['type', 'commits'], ['type', 'body']])
  })

  test('an item whose keys are all in another is the same shape, with the rest optional, in any order', () => {
    const some = { id: 1 }
    const all = { id: 2, title: 'x' }
    expect(itemShapes(describeObjectMap({ items: [all, some] }), 'items')).toEqual([['id', 'title?']])
    expect(itemShapes(describeObjectMap({ items: [some, all] }), 'items')).toEqual([['id', 'title?']])
  })

  test('different fields share a shape only when the keys and types are the same', () => {
    const map = describeObjectMap({
      label: { id: 1 },
      pr: { id: 2, title: 'x', state: 'open' },
      issue: { state: 'open', id: 3, title: 'y' },
      draft: { id: 'a', title: 'x', state: 'open' }
    })
    expect(shapesOf(map, detailOf(map, 'label'))).toEqual([['id']])
    expect(shapesOf(map, detailOf(map, 'pr'))).toEqual([['id', 'title', 'state']])
    expect(detailOf(map, 'issue').objectReferences).toEqual(detailOf(map, 'pr').objectReferences)
    expect(detailOf(map, 'draft').objectReferences).not.toEqual(detailOf(map, 'pr').objectReferences)
  })

  test('null fits any type, so a field that is null in one place does not split a shape', () => {
    const map = describeObjectMap({ user: { id: 1, email: null }, owner: { id: 2, email: 'a@b.c' } })
    expect(map.length).toBe(2)
    expect(detailOf(map, 'email', 1)).toMatchObject({ type: ['object', 'string'], nullable: true, optional: false })
  })

  test('a field does not pick up optional keys from another field that sometimes has the same shape', () => {
    const map = describeObjectMap([{ label: { id: 1 }, base: { id: 2 } }, { label: { id: 3, name: 'bug' }, base: { id: 4 } }])
    expect(shapesOf(map, detailOf(map, 'label', 1))).toEqual([['id', 'name?']])
    expect(shapesOf(map, detailOf(map, 'base', 1))).toEqual([['id']])
  })

  test('one key can have several shapes across the objects of a list', () => {
    const map = describeObjectMap([{ data: { a: 1 } }, { data: { b: 1 } }, { data: [1] }, { data: 'text' }])
    const data = detailOf(map, 'data', 1)
    expect(shapesOf(map, data)).toEqual([['a'], ['b']])
    expect(map[data.arrayReference].isArray).toBe(true)
    expect(data.type).toEqual(['object', 'string'])
  })

  test('an array mixing objects and arrays points to both', () => {
    const map = describeObjectMap([{ id: 1 }, [1, 2]])
    expect(shapesOf(map, map[0].details[0])).toEqual([['id']])
    expect(map[map[0].details[0].arrayReference].details[0].type).toEqual(['number'])
  })

  test('keepValues keeps the values of every object of a shape, each once', () => {
    const map = describeObjectMap([{ id: 1, tag: 'a' }, { id: 2, tag: 'a' }, { id: 3 }], { keepValues: true })
    expect(map[1].details.map(({ key, value }) => [key, value])).toEqual([['id', [1, 2, 3]], ['tag', ['a']]])
  })

  test('a long chain of objects can be described', () => {
    let chain = { name: 'last', next: null }
    for (let i = 0; i < 3000; ++i) chain = { name: 'link', next: chain }
    const map = describeObjectMap(chain)
    expect(map.length).toBe(1)
    expect(map[0].details[1]).toMatchObject({ objectReferences: [0], nullable: true, circular: false })
  })

  test('a list of thousands is described like a short one', () => {
    const list = length => Array.from({ length }, (_, i) => i % 2
      ? { type: 'push', commits: i, by: { id: i } }
      : { type: 'comment', body: null, by: { id: i, name: 'x' } })
    const withoutCounts = map => map.map(({ count, length, details, ...shape }) => ({ ...shape, details: details.map(({ count, summary, ...detail }) => detail) }))
    const map = describeObjectMap(list(5000))
    expect(withoutCounts(map)).toEqual(withoutCounts(describeObjectMap(list(4))))
    expect(map.map(({ count }) => count)).toEqual([1, 2500, 2500, 2500, 2500])
  })
})

describe('describeObjectMap; counts (DNP-6)', () => {
  const countsOf = ({ count, details }) => [count, Object.fromEntries(details.map(detail => [detail.key, detail.count]))]

  test('a shape counts its objects, and each key the objects that have it', () => {
    const [list, item] = describeObjectMap([{ id: 1, name: 'a' }, { id: 2 }, { id: 3, name: null }])
    expect(countsOf(list)).toEqual([1, { 0: 3 }])
    expect(countsOf(item)).toEqual([3, { id: 3, name: 2 }])
    expect(item.details.map(({ optional }) => optional)).toEqual([false, true])
  })

  test("each shape of a field has its own counts; an array's count is its items, in every array of the field", () => {
    const map = describeObjectMap([{ type: 'a', x: [1, 2] }, { type: 'a', x: [3] }, { type: 'b', y: 1 }])
    expect(map.filter(({ isArray }) => !isArray).map(countsOf)).toEqual([[2, { type: 2, x: 2 }], [1, { type: 1, y: 1 }]])
    expect(countsOf(map.filter(({ isArray }) => isArray)[1])).toEqual([2, { 0: 3 }])
  })

  test('an object that is reached twice, or contains itself, counts once', () => {
    const owner = { id: 1 }
    owner.self = owner
    expect(countsOf(describeObjectMap({ one: owner, two: owner })[1])).toEqual([1, { id: 1, self: 1 }])
  })
})

describe('describeObjectMap; discriminator (DNP-6)', () => {
  const push = { type: 'push', commits: 3 }
  const comment = { type: 'comment', body: 'hi' }
  const events = [push, comment, { ...push }]

  test('the field that has the shapes names the key that tells them apart', () => {
    const [list, ...shapes] = describeObjectMap(events)
    expect(list.details[0].discriminator).toEqual({ key: 'type', shapes: [{ reference: 1, values: ['push'] }, { reference: 2, values: ['comment'] }] })
    expect(shapes.flatMap(({ details }) => details).every(({ discriminator }) => discriminator === null)).toBe(true)
  })

  test("only the field's own objects count, not others that share the shape", () => {
    const map = describeObjectMap({ events, other: [{ type: 'comment', commits: 1 }] })
    const detailAt = key => map[map[0].details.find(detail => detail.key === key).arrayReference].details[0]
    expect(detailAt('other').objectReferences).toEqual([detailAt('events').objectReferences[0]])
    expect(detailAt('events').discriminator.key).toBe('type')
  })

  test('there is none when mapLimit leaves a shape out, and arrays in the field are ignored', () => {
    const third = { type: 'push', other: 1 }
    expect(describeObjectMap([...events, third], { mapLimit: 3 })[0].details[0].discriminator).toBe(null)
    expect(describeObjectMap([...events, [1]])[0].details[0].discriminator.key).toBe('type')
  })

  test('a clone has its own copy; merging with another description drops it', () => {
    const [list] = describeObjectMap(events)
    const copy = cloneDescriptor(list)
    copy.details[0].discriminator.shapes[0].values.push('x')
    expect(list.details[0].discriminator.shapes[0].values).toEqual(['push'])
    expect(assignDescriptor(list, list).details[0].discriminator).toBe(null)
  })
})

describe('describeObjectMap; value summaries (DNP-7)', () => {
  const orders = [
    { id: 1, state: 'open', email: 'a@example.com', placed: '2024-01-02', total: 9.5, name: 'Ada' },
    { id: 2, state: 'open', email: 'a@example.com', placed: '2024-01-03', total: 3, name: null }
  ]
  const summaries = (value, options) => Object.fromEntries(describeObjectMap(value, options).at(-1).details.map(({ key, summary }) => [key, summary]))
  const none = { format: null, integer: null, minimum: null, maximum: null, values: null }

  test('each detail sums up its text and numbers, from every object of the shape', () => {
    expect(summaries(orders)).toEqual({
      id: { ...none, integer: true, minimum: 1, maximum: 2 },
      state: { ...none, values: ['open'] },
      email: { ...none, format: 'email' },
      placed: { ...none, format: 'date' },
      total: { ...none, integer: false, minimum: 3, maximum: 9.5 },
      name: null
    })
    expect(describeObjectMap(orders)[1].details.every(({ value }) => value.length === 0)).toBe(true)
  })

  test('maxValues limits the listed texts, or turns them off', () => {
    const list = ['a', 'b', 'a', 'b']
    expect(summaries(list)[0].values).toEqual(['a', 'b'])
    expect(summaries(list, { maxValues: 1 })[0]).toBe(null)
    expect(summaries(list, { maxValues: 0 })[0]).toBe(null)
  })

  test('a clone has its own copy; merging with another description drops it', () => {
    const [list] = describeObjectMap(['a', 'a'])
    cloneDescriptor(list).details[0].summary.values.push('x')
    expect(list.details[0].summary.values).toEqual(['a'])
    expect(assignDescriptor(list, list).details[0].summary).toBe(null)
  })
})

describe('describeObjectMap; empty values', () => {
  const emptyOf = (value, key) => describeObjectMap(value).flatMap(({ details }) => details).filter(detail => detail.key === key).map(({ empty }) => empty)

  test('a detail tells an empty array from an empty object, and lists each once', () => {
    expect(emptyOf({ tags: [] }, 'tags')).toEqual([['array']])
    expect(emptyOf({ meta: {} }, 'meta')).toEqual([['object']])
    expect(emptyOf([{ a: {} }, { a: [] }, { a: {} }], 'a')).toEqual([['object', 'array']])
  })

  test('it is still listed when the key also has values with a shape', () => {
    const map = describeObjectMap([{ a: {} }, { a: { b: 1 } }])
    expect(map[1].details[0]).toMatchObject({ key: 'a', empty: ['object'], objectReferences: [2] })
  })

  test('there is none for null, an instance or a filled value', () => {
    expect(emptyOf([{ a: null }, { a: new Date() }, { a: [1] }, { a: 'x' }], 'a')).toEqual([[]])
  })
})
