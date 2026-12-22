import { setValue } from 'si-funciona'
import { descriptor } from './samples/descriptor'

/**
 * Check if every property this descriptor references (i.e. every nested object/array it points to) has actually
 * had its own descriptor built yet, and set the descriptor's `complete` flag to true if so.
 * @param descriptor - The descriptor to check.
 * @returns The same descriptor, with `complete` updated.
 */
const checkDescriptorComplete = (descriptor: descriptor): descriptor => <descriptor>setValue(
  'complete',
  descriptor.references
    .every(
      (refId: number): boolean => [
        descriptor.details[refId].arrayReference,
        ...descriptor.details[refId].objectReferences
      ].some((ref: number): boolean => typeof ref === 'number')
    ),
  descriptor
)

export default checkDescriptorComplete
