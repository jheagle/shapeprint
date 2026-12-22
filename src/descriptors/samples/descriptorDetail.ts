import { emptyKind } from '../findEmptyKind'
import { valueSummary } from './valueSummary'

/** The key that tells a field's shapes apart, and the values it has in each (`reference` is the shape's index). */
export type discriminator = {
  key: string,
  shapes: Array<{ reference: number, values: Array<string | number | boolean> }>,
}

export type descriptorDetail = {
  index: number,
  key: number | string,
  type: Array<string>,
  value: Array<any>,
  nullable: boolean,
  optional: boolean,
  /** How many of the shape's objects have this key; for an array, how many items there are in all. */
  count: number,
  circular: boolean,
  isReference: boolean,
  isInstance: boolean,
  arrayReference: number | null,
  objectReferences: Array<number>,
  /** Which empty values the key has had, `[]` or `{}`: they have no shape to refer to. */
  empty: Array<emptyKind>,
  /** Set by describeObjectMap when the field has several shapes and one key tells them apart, such as `type`. */
  discriminator: discriminator | null,
  /** Set by describeObjectMap: the format, range or few values of the key's text and numbers. */
  summary: valueSummary | null,
}

const descriptorDetailSample: descriptorDetail = {
  index: 0,
  key: 'keyName',
  type: ['string'],
  value: [''],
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

export default descriptorDetailSample
