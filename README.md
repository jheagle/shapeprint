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

## Several shapes in one field

Each detail lists the shapes its objects have in `objectReferences` (positions in the flat list), and the one array shape
it has in `arrayReference`.

```javascript
const events = describeObjectMap([{ type: 'push', commits: 3 }, { type: 'comment', body: 'hi' }])

events[0].details[0].objectReferences // [1, 2]
events[1].keys // ['type', 'commits']
events[2].keys // ['type', 'body']
```

- **In the same field** (a list's items, or one key across similar objects), objects are one shape when one's keys are
  all in the other, with the rest `optional`. When each has a key the other lacks, they are two shapes.
- **Different fields** share a shape only when the keys and types are the same. `null` fits any type.

A small object whose keys are in several shapes joins the one with the most keys.

## Counts

`count` on a shape is how many objects have it, and on a detail how many of those have the key. For an array, the detail
counts the items.

```javascript
const people = describeObjectMap([{ id: 1, name: 'Ada' }, { id: 2 }, { id: 3, name: 'Alan' }])

people[1].count // 3
people[1].details[1] // { key: 'name', optional: true, count: 2, ... }
```

An object that is reached twice counts once. `assignDescriptor` adds the counts up, so a description can keep growing.

## Telling shapes apart

When a field has several shapes and one key tells them apart, such as `type`, the field's detail names it:

```javascript
const log = describeObjectMap([
  { type: 'push', commits: 3 }, { type: 'comment', body: 'hi' }, { type: 'push', commits: 1 }
])

log[0].details[0].discriminator
// { key: 'type', shapes: [{ reference: 1, values: ['push'] }, { reference: 2, values: ['comment'] }] }
```

Every object must have the key, no value may be in two shapes, and the values must repeat, so an id isn't mistaken for
one. It is `null` when no key fits. These values are kept even without `keepValues`.

## Plans

Next: value formats, `toJsonSchema()`, and
json-fs-query's `INFER SCHEMA`.
