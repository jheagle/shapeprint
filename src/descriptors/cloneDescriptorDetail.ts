import { objectKeys } from 'si-funciona'
import { descriptorDetail } from './samples/descriptorDetail'

/**
 * Get a new copy of an existing descriptor detail so that the original will not be mutated.
 * @param originalDetail - The detail to copy.
 * @returns A new, independent copy.
 */
const cloneDescriptorDetail = (originalDetail: descriptorDetail): descriptorDetail => {
  const copyDetail: descriptorDetail | {} = {}
  objectKeys(originalDetail).forEach((key: string): void => {
    // @ts-ignore
    copyDetail[key] = Array.isArray(originalDetail[key]) ? originalDetail[key].map((value: any): any => value) : originalDetail[key]
  })
  const { discriminator, summary } = originalDetail
  return <descriptorDetail>Object.assign(copyDetail, {
    discriminator: discriminator
      ? { key: discriminator.key, shapes: discriminator.shapes.map(({ reference, values }) => ({ reference, values: [...values] })) }
      : null,
    summary: summary ? { ...summary, values: summary.values ? [...summary.values] : null } : null
  })
}

export default cloneDescriptorDetail
