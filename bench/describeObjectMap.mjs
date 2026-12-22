// How describeObjectMap's time grows with the length of a list: npm run bench (build first; it times dist/).
// The data is made up, in the shape of GitHub's pull requests and events. Time should grow about in line with the size.
import shapeprint from '../dist/index.js'

const { describeObjectMap } = shapeprint

const user = id => ({ id, login: `user${id}`, url: `https://example.com/${id}`, site_admin: false })

const makers = {
  'pull requests': i => ({
    id: i,
    title: `Title ${i}`,
    state: i % 3 ? 'open' : 'closed',
    user: user(i % 50),
    labels: [{ id: i % 9, name: `label${i % 9}` }],
    head: { ref: `branch${i}`, repo: { id: 1, name: 'repo', owner: user(1) } },
    body: i % 4 ? 'Text' : null,
    merged_at: null
  }),
  'events (two shapes)': i => i % 2 ? { type: 'push', commits: i } : { type: 'comment', body: `Text ${i}` }
}

const RUNS = 5

for (const [name, make] of Object.entries(makers)) {
  for (const size of [100, 1000, 5000, 10000]) {
    const list = Array.from({ length: size }, (_, i) => make(i))
    const times = Array.from({ length: RUNS }, () => {
      const start = performance.now()
      describeObjectMap(list)
      return performance.now() - start
    }).sort((a, b) => a - b)
    console.log(`${name}, ${size}: ${times[Math.floor(RUNS / 2)].toFixed(1)} ms (median of ${RUNS})`)
  }
}
