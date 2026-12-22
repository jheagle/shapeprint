import { foundValue } from './findValues'

type step = { position: number, nested: Array<[number | string, number]>, next: number }

/**
 * For each found value, the keys that lead back to a value it is itself nested in (a child's `parent`, for example).
 * Walks with its own stack rather than recursion, so a long chain can't overflow the call stack.
 * @param found - The values from findValues.
 */
const findCircularKeys = (found: Array<foundValue>): Array<Set<number | string>> => {
  const circular: Array<Set<number | string>> = found.map(() => new Set())
  const visited: Set<number> = new Set()
  const above: Set<number> = new Set()
  const enter = (position: number): step => {
    visited.add(position)
    above.add(position)
    const nested = [...found[position].nested].flatMap(([key, positions]) => positions.map((to): [number | string, number] => [key, to]))
    return { position, nested, next: 0 }
  }
  const steps: Array<step> = [enter(0)]
  while (steps.length) {
    const current: step = steps[steps.length - 1]
    if (current.next === current.nested.length) {
      above.delete(current.position)
      steps.pop()
      continue
    }
    const [key, to] = current.nested[current.next++]
    if (above.has(to)) {
      circular[current.position].add(key)
    } else if (!visited.has(to)) {
      steps.push(enter(to))
    }
  }
  return circular
}

export default findCircularKeys
