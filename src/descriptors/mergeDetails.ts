import cloneDescriptorDetail from './cloneDescriptorDetail'
import { descriptorDetail } from './samples/descriptorDetail'

/**
 * Merge details into one, all at once: adding one at a time goes through every value so far again, which is slow for a
 * long list. Takes a list, not separate arguments, since a very long one would overflow the call stack.
 * @param details - At least one; the first gives the merged detail its key and index. None are mutated.
 */
const mergeDetails = (details: Array<descriptorDetail>): descriptorDetail => Object.assign(cloneDescriptorDetail(details[0]), {
  type: [...new Set(details.flatMap(detail => detail.type))],
  value: [...new Set(details.flatMap(detail => detail.value))],
  nullable: details.some(detail => detail.nullable),
  optional: details.some(detail => detail.optional),
  count: details.reduce((sum, detail) => sum + detail.count, 0),
  circular: details.some(detail => detail.circular),
  isReference: details.some(detail => detail.isReference),
  isInstance: details.some(detail => detail.isInstance),
  arrayReference: details.map(detail => detail.arrayReference).find(reference => typeof reference === 'number') ?? null,
  objectReferences: [...new Set(details.flatMap(detail => detail.objectReferences))],
  empty: [...new Set(details.flatMap(detail => detail.empty))],
  // Found from the data itself, so they can't be merged: describe the data together instead
  ...(details.length > 1 ? { discriminator: null, summary: null } : {})
})

export default mergeDetails
