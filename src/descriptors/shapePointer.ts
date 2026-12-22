/** Where a shape is in the schema that toJsonSchema makes, by its index in the descriptorMap. */
const shapePointer = (index: number): string => `#/$defs/shape${index}`

export default shapePointer
