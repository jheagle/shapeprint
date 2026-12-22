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
  objectReferences: []
}

export default descriptorDetailSample
