import { descriptorMap } from './descriptorMap'

/**
 * A worked example descriptorMap, produced by describing a `descriptor` value itself (i.e. describing the shape of
 * a descriptor) - useful as a realistic fixture showing what a multi-entry descriptorMap with actual references
 * looks like, since `descriptorSample`/`descriptorMapSample` alone only demonstrate a trivial single-entry case.
 */
const mappedDescriptorMap: descriptorMap = [
  {
    index: 0,
    details: [
      {
        index: 0,
        key: 'index',
        type: ['number'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 1,
        key: 'details',
        type: ['object'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: true,
        isInstance: false,
        arrayReference: 1,
        objectReferences: []
      },
      {
        index: 2,
        key: 'length',
        type: ['number'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 3,
        key: 'count',
        type: ['number'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 4,
        key: 'keys',
        type: ['object'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: true,
        isInstance: false,
        arrayReference: 3,
        objectReferences: []
      },
      {
        index: 5,
        key: 'references',
        type: ['object'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 6,
        key: 'isArray',
        type: ['boolean'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 7,
        key: 'complete',
        type: ['boolean'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      }
    ],
    length: 8,
    count: 1,
    keys: [
      'index',
      'details',
      'length',
      'count',
      'keys',
      'references',
      'isArray',
      'complete'
    ],
    references: [
      1,
      4
    ],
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
        count: 1,
        circular: false,
        isReference: true,
        isInstance: false,
        arrayReference: null,
        objectReferences: [2]
      }
    ],
    length: 1,
    count: 1,
    keys: [0],
    references: [0],
    isArray: true,
    complete: true
  },
  {
    index: 2,
    details: [
      {
        index: 0,
        key: 'index',
        type: ['number'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 1,
        key: 'key',
        type: ['string'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 2,
        key: 'type',
        type: ['object'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: true,
        isInstance: false,
        arrayReference: 3,
        objectReferences: []
      },
      {
        index: 3,
        key: 'value',
        type: ['object'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: true,
        isInstance: false,
        arrayReference: 3,
        objectReferences: []
      },
      {
        index: 4,
        key: 'nullable',
        type: ['boolean'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 5,
        key: 'optional',
        type: ['boolean'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 6,
        key: 'count',
        type: ['number'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 7,
        key: 'circular',
        type: ['boolean'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 8,
        key: 'isReference',
        type: ['boolean'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 9,
        key: 'isInstance',
        type: ['boolean'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 10,
        key: 'arrayReference',
        type: ['object'],
        value: [],
        nullable: true,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      },
      {
        index: 11,
        key: 'objectReferences',
        type: ['object'],
        value: [],
        nullable: false,
        optional: false,
        count: 1,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      }
    ],
    length: 12,
    count: 1,
    keys: [
      'index',
      'key',
      'type',
      'value',
      'nullable',
      'optional',
      'count',
      'circular',
      'isReference',
      'isInstance',
      'arrayReference',
      'objectReferences'
    ],
    references: [
      2,
      3
    ],
    isArray: false,
    complete: true
  },
  {
    index: 3,
    details: [
      {
        index: 0,
        key: 0,
        type: ['string'],
        value: [],
        nullable: false,
        optional: false,
        count: 3,
        circular: false,
        isReference: false,
        isInstance: false,
        arrayReference: null,
        objectReferences: []
      }
    ],
    length: 1,
    count: 3,
    keys: [0],
    references: [],
    isArray: true,
    complete: true
  }
]

export default mappedDescriptorMap
