export type textFormat = 'date' | 'timestamp' | 'uuid' | 'email' | 'url'

/** What is known about a field's text and numbers; each part is null when it doesn't apply. */
export type valueSummary = {
  /** The format that every text has. */
  format: textFormat | null,
  /** Whether every number is whole. */
  integer: boolean | null,
  minimum: number | null,
  maximum: number | null,
  /** The different texts, when there are few and they repeat. */
  values: Array<string> | null,
}

const valueSummarySample: valueSummary = {
  format: null,
  integer: null,
  minimum: null,
  maximum: null,
  values: null
}

export default valueSummarySample
