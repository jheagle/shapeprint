import assignDescriptor from './assignDescriptor'
import describeObject from './describeObject'
import descriptorSample from './samples/descriptor'

describe('assignDescriptor', () => {
  test('assigns new value on same detail', () => {
    expect(assignDescriptor(descriptorSample, describeObject({ keyName: 'someString' })))
      .toMatchObject({
        details: [
          {
            key: 'keyName',
            type: ['string'],
            value: ['', 'someString']
          }
        ],
        length: 1,
        keys: ['keyName'],
        references: [],
        isArray: false,
        complete: true
      })
  })

  test('assigns empty array detail to filled array detail', () => {
    const childOne = { name: 'child one' }
    const childTwo = { name: 'child two' }
    const children = describeObject([childOne, childTwo])
    const noChildren = describeObject([])
    expect(assignDescriptor(children, noChildren))
      .toMatchObject({
        details: [
          {
            key: 0,
            type: ['object'],
            value: [childOne, childTwo]
          }
        ],
        length: 2,
        keys: [0],
        references: [0],
        isArray: true,
        complete: true
      })
  })

  test('adds the counts up, without changing the originals', () => {
    const first = describeObject({ id: 1, name: 'a' })
    const merged = assignDescriptor(first, describeObject({ id: 2 }), describeObject({ id: 3, tag: 'x' }))
    expect(merged.count).toBe(3)
    expect(merged.details.map(({ key, count, optional }) => [key, count, optional])).toEqual([['id', 3, false], ['name', 1, true], ['tag', 1, true]])
    expect([first.count, first.details[0].count]).toEqual([1, 1])
  })
})
