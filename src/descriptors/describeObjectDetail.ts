import { emptyObject, isCloneable, isInstanceObject } from 'si-funciona'
import findEmptyKind, { emptyKind } from './findEmptyKind'
import { descriptorDetail } from './samples/descriptorDetail'

/**
 * Trace a single property's value and produce the descriptorDetail describing it (type, nullability, whether it
 * references a nested object/array, etc.) - the per-property building block used by
 * {@link module:objectDescriptors.describeObject}.
 * @param value - The property's value to describe.
 * @param key - The property name (or array index) this value belongs to.
 * @param index - This detail's intended position within its parent descriptor's `details` array.
 */
const describeObjectDetail = (value: any, key: number | string = 0, index: number = 0): descriptorDetail => {
  const type: string = (typeof value)
  const empty: emptyKind | null = findEmptyKind(value)
  return {
    index,
    key,
    type: [type],
    value: [value],
    nullable: value === null,
    optional: false,
    count: 1,
    circular: false,
    isReference: isCloneable(value) && !emptyObject(value),
    isInstance: isInstanceObject(value),
    arrayReference: null,
    objectReferences: [],
    empty: empty ? [empty] : [],
    discriminator: null,
    summary: null
  }
}

export default describeObjectDetail
