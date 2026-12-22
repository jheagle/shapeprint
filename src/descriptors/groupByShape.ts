import { foundValue } from './findValues'

type shapeGroup = {
  members: Array<number>,
  isArray: boolean,
  types: Map<number | string, Set<string>>,
  nested: Map<number | string, Set<number>>,
}

/** Add each key's items to the same key in another map. In place: a copy per merge is slow for a long list. */
const addAll = <item>(into: Map<number | string, Set<item>>, from: Map<number | string, Set<item>>): void => from.forEach((items, key) => {
  const existing: Set<item> | undefined = into.get(key)
  if (existing) {
    items.forEach(item => existing.add(item))
  } else {
    into.set(key, new Set(items))
  }
})

/**
 * Group found values that have the same shape, by two rules:
 * - Values of the same field (an array's items, or one key across objects of the same shape) are probably related, so
 *   objects are one shape when one's keys are all in the other, with the rest optional. When each has a key the other
 *   lacks, they stay two shapes. Arrays of the same field are always one shape, which covers the items of them all.
 * - Values of different fields share a shape only when their keys and types are the same (null fits any type), and
 *   arrays only when their items have the same types and shapes.
 *
 * Fields are settled before anything is shared between them, so a shape doesn't pick up another field's optional keys.
 * @param found - The values from findValues.
 * @returns For each found value, the position of its group's first value.
 */
const groupByShape = (found: Array<foundValue>): Array<number> => {
  const groupOf: Array<number> = found.map((value, position) => position)
  const groups: Map<number, shapeGroup> = new Map(found.map(({ isArray, types, nested }, position) => [position, {
    members: [position],
    isArray,
    types: new Map([...types].map(([key, keyTypes]) => [key, new Set(keyTypes)])),
    nested: new Map([...nested].map(([key, positions]) => [key, new Set(positions)]))
  }]))
  const merge = (one: number, other: number): void => {
    const [into, from] = one < other ? [one, other] : [other, one]
    const target: shapeGroup = groups.get(into)
    const source: shapeGroup = groups.get(from)
    source.members.forEach(member => {
      target.members.push(member)
      groupOf[member] = into
    })
    addAll(target.types, source.types)
    addAll(target.nested, source.nested)
    groups.delete(from)
  }
  /** The groups a field's values are in now, first found first. */
  const groupsAt = (nested: Set<number>): Array<number> => [...new Set([...nested].map(position => groupOf[position]))].sort((a, b) => a - b)

  const mergeSameField = (nested: Set<number>): boolean => {
    const all: Array<number> = groupsAt(nested)
    const arrays: Array<number> = all.filter(position => groups.get(position).isArray)
    // Most keys first, so each object only has to be compared with those that could hold all of its keys
    const objects: Array<number> = all.filter(position => !groups.get(position).isArray)
      .sort((a, b) => groups.get(b).types.size - groups.get(a).types.size)
    arrays.slice(1).forEach(position => merge(arrays[0], position))
    const variants: Array<number> = []
    objects.forEach(position => {
      const keys = [...groups.get(position).types.keys()]
      const match: number = variants.findIndex(variant => keys.every(key => groups.get(variant).types.has(key)))
      if (match < 0) {
        variants.push(position)
        return
      }
      merge(variants[match], position)
      variants[match] = groupOf[position]
    })
    return arrays.length > 1 || variants.length < objects.length
  }

  const mergeFields = (): boolean => {
    let merged: boolean = false
    let changed: boolean = true
    while (changed) {
      changed = false
      for (const position of [...groups.keys()]) {
        // Merging can remove a group before its turn
        for (const key of [...(groups.get(position)?.nested.keys() ?? [])]) {
          const nested = groups.get(position)?.nested.get(key)
          changed = (nested ? mergeSameField(nested) : false) || changed
        }
      }
      merged = merged || changed
    }
    return merged
  }

  const sameTypes = (one: shapeGroup, other: shapeGroup): boolean => [...one.types].every(([key, types]) => {
    const otherTypes: Set<string> = other.types.get(key)
    return !types.size || !otherTypes.size || (types.size === otherTypes.size && [...types].every(type => otherTypes.has(type)))
  })

  const shareBetweenFields = (): boolean => {
    let merged: boolean = false
    const candidates: Map<string, Array<number>> = new Map()
    for (const position of [...groups.keys()]) {
      const group: shapeGroup = groups.get(position)
      const parts = group.isArray
        ? ['array', ...[...group.nested].map(([key, nested]) => [key, groupsAt(nested)])]
        : ['object', ...[...group.types.keys()].map(String).sort()]
      const signature: string = JSON.stringify(parts)
      const alike: Array<number> = candidates.get(signature) ?? []
      const match: number = alike.find(other => sameTypes(groups.get(other), group))
      if (typeof match === 'undefined') {
        candidates.set(signature, [...alike, position])
      } else {
        merge(match, position)
        merged = true
      }
    }
    return merged
  }

  mergeFields()
  while (shareBetweenFields()) {
    mergeFields()
  }
  return groupOf
}

export default groupByShape
