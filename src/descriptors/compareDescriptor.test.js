import compareDescriptor from './compareDescriptor'
import describeObject from './describeObject'
import describeObjectMap from './describeObjectMap'
import descriptorSample from './samples/descriptor'

describe('compareDescriptor; object-descriptors', () => {
  test('will return true for two exact match descriptors of objects', () => {
    expect(compareDescriptor(
      descriptorSample,
      descriptorSample
    )).toBe(true)
  })

  test('will return true for descriptor where all keys exist in another descriptor of an object', () => {
    expect(compareDescriptor(
      descriptorSample,
      describeObject({ keyName: '', someNumber: 23 })
    )).toBe(true)
  })

  test('will return true when the smaller descriptor\'s keys exist in another descriptor of an object', () => {
    expect(compareDescriptor(
      describeObject({ keyName: '', someNumber: 23 }),
      descriptorSample
    )).toBe(true)
  })

  test('will return false for descriptor where the keys exist but have a different type of an object', () => {
    expect(compareDescriptor(
      descriptorSample,
      describeObject({ keyName: 23 })
    )).toBe(false)
  })

  test('will return false for descriptor where no keys match for an object', () => {
    expect(compareDescriptor(
      descriptorSample,
      describeObject({ someName: '' })
    )).toBe(false)
  })

  test('will return false for the smallest descriptor when not all keys match the other descriptor for an object', () => {
    expect(compareDescriptor(
      describeObject({ keyName: '', someNumber: 23 }),
      describeObject({ keyName: '', someNull: null })
    )).toBe(false)
  })
})

describe('compareDescriptor; array-descriptors', () => {
  test('will return true for two exact match descriptors of arrays', () => {
    expect(compareDescriptor(
      describeObject(['']),
      describeObject([''])
    )).toBe(true)
  })

  test('will return true for the same type and length', () => {
    expect(compareDescriptor(
      describeObject(['', 1, null]),
      describeObject([23, '', 6])
    )).toBe(true)
  })

  test('will return false if second descriptor has length of 0 and first does not match', () => {
    expect(compareDescriptor(
      describeObject(['', 1]),
      describeObject([])
    )).toBe(false)
  })

  test('will return false for array descriptor comparison with object descriptor', () => {
    expect(compareDescriptor(
      describeObject(['']),
      describeObject({ 0: '' })
    )).toBe(false)
  })
})

describe('compareDescriptor; arrays of objects (DNP-4)', () => {
  test('will return false for arrays of differently-shaped objects', () => {
    expect(compareDescriptor(
      describeObject([{ id: 1, labels: [{ id: 9 }] }]),
      describeObject([{ id: 9, name: 'bug' }])
    )).toBe(false)
  })

  test('will return true for arrays of the same shape of object', () => {
    expect(compareDescriptor(
      describeObject([{ id: 1, login: 'a' }]),
      describeObject([{ id: 2, login: 'b' }, { id: 3, login: 'c' }])
    )).toBe(true)
  })

  test('will compare arrays of arrays by their innermost items', () => {
    expect(compareDescriptor(
      describeObject([[{ id: 1 }]]),
      describeObject([[{ name: 'a' }]])
    )).toBe(false)
  })

  test('will use the map for an item shape that is already described', () => {
    const map = [describeObject({ id: 1, login: 'a' })]
    const described = describeObject([{ id: 1, login: 'a' }])
    described.details[0].value = []
    described.details[0].objectReferences = [0]
    expect(compareDescriptor(described, describeObject([{ id: 2, login: 'b' }]), map)).toBe(true)
    expect(compareDescriptor(described, describeObject([{ name: 'c' }]), map)).toBe(false)
  })

  test('will return true when an item shape is unknown, as before', () => {
    const cleared = describeObject([{ id: 1 }])
    cleared.details[0].value = []
    expect(compareDescriptor(cleared, describeObject([{ name: 'a' }]))).toBe(true)
  })

  test('will end for an array that contains itself', () => {
    const map = [describeObject([[1]])]
    map[0].details[0].value = []
    map[0].details[0].arrayReference = 0
    expect(compareDescriptor(map[0], map[0], map)).toBe(true)
  })

  test('counts make no difference', () => {
    const [, many] = describeObjectMap([{ id: 1 }, { id: 2 }])
    expect(many.count).toBe(2)
    expect(compareDescriptor(many, describeObject({ id: 3 }))).toBe(true)
  })
})
