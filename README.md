# shapeprint

[![tests](https://github.com/jheagle/shapeprint/actions/workflows/tests.yml/badge.svg)](https://github.com/jheagle/shapeprint/actions/workflows/tests.yml)

Describe the shape of any object or array, not its values: each property's type(s), whether it can be null, and a
reference to the description of any nested object or array. The result is a flat, serializable list, so deeply nested
and circular objects are described without recursing forever: a value already described is pointed to again.

Describe two objects and compare the results to tell whether they have the same shape even when they're different
references. Describe several similar objects into one description to get a more general shape.

shapeprint started as the `descriptors` module of [si-funciona](https://github.com/jheagle/si-funciona), which it
depends on for its helpers. si-funciona still exports the descriptors, deprecated, until its next major version.

## Install

```shell
npm install shapeprint
```

## Example

```javascript
import { compareDescriptor, describeObjectMap } from 'shapeprint'

const order = { id: 1, items: [{ sku: 'A1', qty: 2 }], note: null }

// A flat list: one descriptor for the order, one for its items array, one for an item
const shape = describeObjectMap(order)

// Two different objects with the same keys and types have the same shape: true
compareDescriptor(shape[0], describeObjectMap({ id: 2, items: [{ sku: 'B2', qty: 1 }], note: null })[0])

// Different keys: false
compareDescriptor(shape[0], describeObjectMap({ name: 'Ada' })[0])
```

## Plans

Next: compare arrays by the shape of their items, and let one field have several shapes (a union). Later: how often each
key appears, the field that tells shapes apart, value formats, `toJsonSchema()`, and json-fs-query's `INFER SCHEMA`.
