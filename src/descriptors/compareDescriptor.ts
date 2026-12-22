import assignDescriptor from './assignDescriptor'
import describeObject from './describeObject'
import { emptyObject, isCloneable } from 'si-funciona'
import { descriptor } from './samples/descriptor'
import { descriptorDetail } from './samples/descriptorDetail'
import { descriptorMap } from './samples/descriptorMap'

type itemShapes = { object: Array<descriptor>, array: Array<descriptor> }

/** One of each: the descriptors whose keys and types differ. */
const uniqueShapes = (descriptors: Array<descriptor>): Array<descriptor> => [...new Map(descriptors.map(
  (item: descriptor): [string, descriptor] => [JSON.stringify(item.details.map(({ key, type }) => [key, type])), item]
)).values()]

/**
 * Find the shapes of an array's items: the descriptors its objects point to and the one its nested arrays point to.
 * Uses the map's descriptors when the item detail already references them, or else describes the item values the
 * detail still holds. A list is empty when the shapes can't be known (no reference and the values were cleared).
 * @param arrayDescriptor - The array's descriptor (its items share the one detail, key 0).
 * @param map - The descriptors described so far, if any.
 */
const findItemShapes = (arrayDescriptor: descriptor, map: descriptorMap): itemShapes => {
  const itemDetail: descriptorDetail = arrayDescriptor.details[0]
  const nested: Array<any> = itemDetail.value.filter((value: any): boolean => isCloneable(value) && !emptyObject(value))
  const mappedObjects: Array<descriptor> = itemDetail.objectReferences.map(reference => map[reference]).filter(Boolean)
  const mappedArray: descriptor | undefined = map[itemDetail.arrayReference]
  const [firstArray, ...arrays]: Array<descriptor> = nested.filter(value => Array.isArray(value)).map(value => describeObject(value))
  const describedArrays: Array<descriptor> = firstArray ? [assignDescriptor(firstArray, ...arrays)] : []
  return {
    object: mappedObjects.length ? mappedObjects : uniqueShapes(nested.filter(value => !Array.isArray(value)).map(value => describeObject(value))),
    array: mappedArray ? [mappedArray] : describedArrays
  }
}

/**
 * Compare two descriptors, remembering the pairs already being compared, so a shape that contains itself ends.
 * @param descriptor1 - The first descriptor to compare.
 * @param descriptor2 - The second descriptor to compare.
 * @param map - The descriptors described so far.
 * @param seen - The pairs of descriptors compared further up.
 */
const compareShapes = (descriptor1: descriptor, descriptor2: descriptor, map: descriptorMap, seen: Array<[descriptor, descriptor]>): boolean => {
  if (descriptor1.isArray !== descriptor2.isArray) {
    return false
  }
  if (descriptor1.length === 0 || descriptor2.length === 0) {
    return descriptor1.length === descriptor2.length
  }
  const smallerDescriptor: descriptor = descriptor1.length <= descriptor2.length ? descriptor1 : descriptor2
  const largerDescriptor: descriptor = descriptor2.length >= descriptor1.length ? descriptor2 : descriptor1
  const keysMatch: boolean = smallerDescriptor.keys.every((key: number | string): boolean => largerDescriptor.keys.includes(key))
    ? smallerDescriptor.details.every((detail: descriptorDetail): boolean => detail.type.some((type: string): boolean => largerDescriptor.details.find((foundDetail: descriptorDetail): boolean => foundDetail.key === detail.key).type.includes(type)))
    : false
  if (!keysMatch || !descriptor1.isArray) {
    return keysMatch
  }
  if (seen.some(([seen1, seen2]) => (seen1 === descriptor1 && seen2 === descriptor2) || (seen1 === descriptor2 && seen2 === descriptor1))) {
    return true
  }
  // Every array of objects has the same keys ([0]) and type ('object'), so arrays also compare the shapes of their items
  const items1: itemShapes = findItemShapes(descriptor1, map)
  const items2: itemShapes = findItemShapes(descriptor2, map)
  const nextSeen: Array<[descriptor, descriptor]> = [...seen, [descriptor1, descriptor2]]
  // Each shape on one side needs a match on the other
  const matches = (shapes: Array<descriptor>, others: Array<descriptor>): boolean =>
    shapes.every(shape => others.some(other => compareShapes(shape, other, map, nextSeen)))
  return (['object', 'array'] as const).every((kind): boolean => !items1[kind].length || !items2[kind].length ||
    (matches(items1[kind], items2[kind]) && matches(items2[kind], items1[kind])))
}

/**
 * Check if two descriptors are the same or similar, in that the smaller one's keys are all present in the larger
 * one and their types line up. (describeObjectMap is stricter when it decides whether two fields share a shape.) Arrays
 * also compare the shapes of their items, so two arrays of differently-shaped objects are not the same.
 * @param descriptor1 - The first descriptor to compare.
 * @param descriptor2 - The second descriptor to compare.
 * @param map - The descriptors described so far, where an array's items' shapes are found once they are
 * referenced. Without it, only the item values a descriptor still holds are compared.
 * @returns True if the descriptors describe a compatible shape.
 */
const compareDescriptor = (descriptor1: descriptor, descriptor2: descriptor, map: descriptorMap = []): boolean =>
  compareShapes(descriptor1, descriptor2, map, [])

export default compareDescriptor
