import { emptyObject, isInstanceObject } from 'si-funciona'

/** The kinds of value that can be empty, and so have no shape to refer to. */
export type emptyKind = 'array' | 'object'

/**
 * Tell which kind of empty value this is. An instance, such as a Date, is never one: it may hold more than its keys show.
 * @param value - Any value.
 * @returns `array` for `[]`, `object` for `{}`, otherwise null.
 */
const findEmptyKind = (value: any): emptyKind | null => {
  if (typeof value !== 'object' || value === null || isInstanceObject(value) || !emptyObject(value)) {
    return null
  }
  return Array.isArray(value) ? 'array' : 'object'
}

export default findEmptyKind
