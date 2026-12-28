import { DEPTH, LABEL, PERIMETER, SEAL, WIDTH } from '../src/bag-layout.js'
import { clamp, layeredNoise, smooth } from './noise.js'

const FILLED = 0.62
const LAYER_GAP = 0.003

const halfDepthAt = (height) => (DEPTH / 2) * (1 - smooth(0.52, 0.93, height)) + LAYER_GAP

/** The bag as it is folded in the factory, before the coffee pushes it into shape. */
function foldedPoint(along, halfDepth) {
  const half = DEPTH / 2
  const inward = Math.sqrt(Math.max(0, half * half - halfDepth * halfDepth))
  if (along < WIDTH) return [along - WIDTH / 2, halfDepth]
  if (along < WIDTH + DEPTH) {
    const share = 1 - (along - WIDTH) / half
    return [WIDTH / 2 - inward * (1 - Math.abs(share)), halfDepth * share]
  }
  if (along < 2 * WIDTH + DEPTH) return [WIDTH / 2 - (along - WIDTH - DEPTH), -halfDepth]
  const share = 1 - (along - 2 * WIDTH - DEPTH) / half
  return [-WIDTH / 2 + inward * (1 - Math.abs(share)), -halfDepth * share]
}

/** Columns must hit the four edges and the two inner folds exactly. */
function columnsFor(resolution) {
  const wide = Math.round(WIDTH * resolution)
  const half = Math.round((DEPTH / 2) * resolution)
  const columns = []
  const add = (from, length, count) => {
    for (let step = 0; step < count; step++) columns.push(from + (length * step) / count)
  }
  add(0, WIDTH, wide)
  add(WIDTH, DEPTH / 2, half)
  add(WIDTH + DEPTH / 2, DEPTH / 2, half)
  add(WIDTH + DEPTH, WIDTH, wide)
  add(2 * WIDTH + DEPTH, DEPTH / 2, half)
  add(2 * WIDTH + 1.5 * DEPTH, DEPTH / 2, half)
  const folds = new Set([0, wide, wide + half, wide + 2 * half, 2 * wide + 2 * half, 2 * wide + 3 * half])
  return { columns, folds }
}

function foldBag(resolution) {
  const { columns, folds } = columnsFor(resolution)
  const rows = resolution + 1
  const count = columns.length
  const position = new Float64Array(rows * count * 3)
  let height = 0
  for (let row = 0; row < rows; row++) {
    const flat = row / resolution
    const halfDepth = halfDepthAt(flat)
    if (row > 0) {
      const lean = halfDepth - halfDepthAt((row - 1) / resolution)
      height += Math.sqrt(1 / resolution ** 2 - lean * lean)
    }
    columns.forEach((along, column) => {
      const [x, z] = foldedPoint(along, halfDepth)
      position.set([x, height, z], (row * count + column) * 3)
    })
  }
  return { resolution, columns, folds, rows, count, position }
}

/** The same shape with more points. */
function refine(coarse, resolution) {
  const fine = foldBag(resolution)
  for (let row = 0; row < fine.rows; row++) {
    fine.columns.forEach((along, column) => {
      const point = pointOn(coarse, coarse.position, along, row / resolution)
      fine.position.set(point, (row * fine.count + column) * 3)
    })
  }
  return fine
}

/** Interpolated value of a three-part attribute at a place of the flat foil. */
export function pointOn(bag, values, along, flat) {
  const { columns, count, rows, resolution } = bag
  let low = 0
  let high = count
  while (high - low > 1) {
    const middle = (low + high) >> 1
    if (columns[middle] <= along + 1e-9) low = middle
    else high = middle
  }
  const next = low + 1 === count ? PERIMETER : columns[low + 1]
  const u = Math.min(1, Math.max(0, (along - columns[low]) / (next - columns[low])))
  const row = Math.min(rows - 2, Math.floor(flat * resolution))
  const v = flat * resolution - row
  const right = (low + 1) % count
  const at = (r, c, axis) => values[(r * count + c) * 3 + axis]
  return [0, 1, 2].map(
    (axis) =>
      (at(row, low, axis) * (1 - u) + at(row, right, axis) * u) * (1 - v) +
      (at(row + 1, low, axis) * (1 - u) + at(row + 1, right, axis) * u) * v,
  )
}

export function normalsOf({ position, rows, count }) {
  const normals = new Float64Array(position.length)
  const at = (row, column) => (row * count + ((column + count) % count)) * 3
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < count; column++) {
      const [l, r] = [at(row, column - 1), at(row, column + 1)]
      const [d, u] = [at(Math.max(0, row - 1), column), at(Math.min(rows - 1, row + 1), column)]
      const [ax, ay, az] = [0, 1, 2].map((axis) => position[r + axis] - position[l + axis])
      const [bx, by, bz] = [0, 1, 2].map((axis) => position[u + axis] - position[d + axis])
      const normal = [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx]
      const length = Math.hypot(...normal) || 1
      normals.set(normal.map((value) => value / length), at(row, column))
    }
  }
  return normals
}

/** Settles the folded bag in steps, from few points to many. */
export function fillBag({ seed, turn }) {
  const slack = { down: 0.022, back: -0.022, turn, roll: 0.013, x: 0.007, bow: -0.01 }
  const still = { down: 0, back: 0, turn: 0, roll: 0, x: 0, bow: 0 }
  const coarse = settle(foldBag(60), {
    rounds: 500,
    stiffness: 0.09,
    pressure: 3e-5,
    fullness: 1.01,
    slack,
    seed,
  })
  return settle(refine(coarse, 130), {
    rounds: 260,
    stiffness: 0.15,
    pressure: 8e-6,
    fullness: 1,
    slack: still,
    seed,
  })
}

const onLabel = (along, flat) =>
  along > LABEL.left && along < LABEL.right && flat > LABEL.bottom && flat < LABEL.top

/** Threads between neighbours. Foil does not stretch, but it bends easily, except on its folds and the label. */
function threadsOf(bag, { stiffness }) {
  const { rows, count, resolution, folds, columns } = bag
  const flat = foldFlatDistances(bag)
  const from = []
  const to = []
  const length = []
  const strength = []
  const link = (a, b, rest, share) => {
    from.push(a * 3)
    to.push(b * 3)
    length.push(rest)
    strength.push(Math.min(0.5, share))
  }
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < count; column++) {
      const here = row * count + column
      const right = row * count + ((column + 1) % count)
      const far = row * count + ((column + 2) % count)
      const bending = onLabel(columns[column], row / resolution) ? stiffness * 5 : stiffness
      link(here, right, flat(column, 1), 0.5)
      if (!folds.has((column + 1) % count)) link(here, far, flat(column, 2), bending)
      if (row + 1 < rows) {
        const up = here + count
        const upRight = right + count
        const diagonal = Math.hypot(flat(column, 1), 1 / resolution)
        link(here, up, 1 / resolution, 1)
        link(here, upRight, diagonal, 0.5)
        link(right, up, diagonal, 0.5)
      }
      if (row + 2 < rows) link(here, here + 2 * count, 2 / resolution, bending)
    }
  }
  // Neighbouring threads are solved in random order, otherwise the wrinkles would follow the order.
  return {
    from: Int32Array.from(from),
    to: Int32Array.from(to),
    length: Float64Array.from(length),
    strength: Float64Array.from(strength),
  }
}

function foldFlatDistances({ columns, count }) {
  return (column, steps) => {
    const end = column + steps
    return (end >= count ? columns[end - count] + PERIMETER : columns[end]) - columns[column]
  }
}

/** Pressure of the beans. It grows with the depth. Above them, the bag has lost a little air. */
function pressureAt(along, flat, seed) {
  const lumps = 1 + 0.5 * layeredNoise(along * 9, flat * 9, 3, 2, seed)
  const beans = smooth(FILLED + 0.06, FILLED - 0.12, flat) * (0.45 + 0.55 * (1 - flat / FILLED))
  return beans * lumps - 0.16 * smooth(FILLED - 0.05, FILLED + 0.1, flat)
}

function settle(bag, { rounds, stiffness, pressure, slack, seed, fullness }) {
  const { position, rows, count, columns, resolution } = bag
  const threads = threadsOf(bag, { stiffness })
  const order = threads.from.length
  const previous = Float64Array.from(position)
  const pinnedFrom = Math.floor((1 - SEAL) * resolution)
  const top = topOf(bag)
  const weight = new Float64Array(rows * count).fill(1)
  const force = new Float64Array(rows * count)
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < count; column++) {
      const index = row * count + column
      if (row === 0 || row >= pinnedFrom) weight[index] = 0
      force[index] = pressureAt(columns[column], row / resolution, seed) * pressure
    }
  }
  const beans = volumeOf(bag) * fullness
  let push = 1
  const goal = sealGoal(bag, pinnedFrom, top, slack)
  for (let round = 0; round < rounds; round++) {
    const share = smooth(0, 0.35, round / rounds)
    if (round % 4 === 0) {
      bag.normals = normalsOf(bag)
      // Beans fill a fixed space. They push until they have it, unlike air.
      push = clamp((beans / volumeOf(bag) - 1) * 40, -0.2, 1)
    }
    for (let index = 0; index < weight.length; index++) {
      const at = index * 3
      if (weight[index] === 0) continue
      for (let axis = 0; axis < 3; axis++) {
        const speed = (position[at + axis] - previous[at + axis]) * 0.965
        previous[at + axis] = position[at + axis]
        position[at + axis] += speed + bag.normals[at + axis] * force[index] * (force[index] > 0 ? push : 1)
      }
      if (position[at + 1] < 0) position[at + 1] = 0
    }
    goal(share)
    for (let pass = 0; pass < 6; pass++) {
      const start = pass % 2 ? order - 1 : 0
      const step = pass % 2 ? -1 : 1
      for (let index = start; index >= 0 && index < order; index += step) pull(threads, index, position, weight)
    }
    keepSides(bag, pinnedFrom)
  }
  bag.normals = normalsOf(bag)
  return bag
}

function pull({ from, to, length, strength }, index, position, weight) {
  const a = from[index]
  const b = to[index]
  const [wa, wb] = [weight[a / 3], weight[b / 3]]
  if (wa + wb === 0) return
  const dx = position[b] - position[a]
  const dy = position[b + 1] - position[a + 1]
  const dz = position[b + 2] - position[a + 2]
  const distance = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-9
  const move = (strength[index] * (distance - length[index])) / distance / (wa + wb)
  position[a] += dx * move * wa
  position[a + 1] += dy * move * wa
  position[a + 2] += dz * move * wa
  position[b] -= dx * move * wb
  position[b + 1] -= dy * move * wb
  position[b + 2] -= dz * move * wb
}

const topOf = ({ position, rows, count }) => position[(rows - 1) * count * 3 + 1]

/** The closed seal sinks a little, leans back and turns, so that the foil below gets its dents. */
function sealGoal({ position, count, rows }, pinnedFrom, top, slack) {
  const start = position.slice(pinnedFrom * count * 3)
  return (share) => {
    const turn = slack.turn * share
    const roll = slack.roll * share
    for (let index = 0; index < (rows - pinnedFrom) * count; index++) {
      const [x, y, z] = [start[index * 3], start[index * 3 + 1], start[index * 3 + 2]]
      const at = (pinnedFrom * count + index) * 3
      const bow = slack.bow * share * (1 - (2 * x / WIDTH) ** 2)
      position[at] = x * Math.cos(turn) + z * Math.sin(turn) + (y - top) * -roll + slack.x * share
      position[at + 1] = y - slack.down * share + x * roll
      position[at + 2] = z * Math.cos(turn) - x * Math.sin(turn) + slack.back * share + bow
    }
  }
}

/** Front and back never cross, and the folded sides stay between them. */
function keepSides({ position, count, columns, folds }, pinnedFrom) {
  const [, right, , back, left] = [...folds]
  const heightOf = (panel, row, x) => {
    const share = Math.min(1, Math.max(0, (panel === 0 ? x + WIDTH / 2 : WIDTH / 2 - x) / WIDTH)) * right
    const low = Math.min(right - 1, Math.floor(share))
    const at = (column) => position[(row * count + ((panel + column) % count)) * 3 + 2]
    return at(low) + (at(low + 1) - at(low)) * (share - low)
  }
  const reach = Math.ceil(pinnedFrom * 0.025)
  for (let row = Math.floor(pinnedFrom * 0.45); row < pinnedFrom; row++) {
    for (let column = 0; column < right; column++) {
      const front = (row * count + column) * 3
      const behind = (row * count + ((left - column + count) % count)) * 3
      const overlap = position[behind + 2] + 2 * LAYER_GAP - position[front + 2]
      if (overlap <= 0) continue
      position[front + 2] += overlap / 2
      position[behind + 2] -= overlap / 2
    }
    for (let column = 0; column < count; column++) {
      const along = columns[column]
      if (along <= WIDTH || (along >= WIDTH + DEPTH && along <= 2 * WIDTH + DEPTH)) continue
      const at = (row * count + column) * 3
      const near = [-reach, 0, reach].map((step) => Math.min(pinnedFrom, row + step))
      const highest = Math.min(...near.map((r) => heightOf(0, r, position[at]))) - LAYER_GAP
      const lowest = Math.max(...near.map((r) => heightOf(back, r, position[at]))) + LAYER_GAP
      if (highest < lowest) {
        position[at + 2] = (highest + lowest) / 2
        continue
      }
      position[at + 2] = Math.min(highest, Math.max(lowest, position[at + 2]))
    }
  }
}

/** Volume of the bag, from the slices between its rows. */
function volumeOf({ position, rows, count }) {
  let volume = 0
  for (let row = 1; row < rows; row++) {
    let area = 0
    const start = row * count * 3
    for (let column = 0; column < count; column++) {
      const a = start + column * 3
      const b = start + ((column + 1) % count) * 3
      area += position[a + 2] * position[b] - position[b + 2] * position[a]
    }
    const height = position[start + 1] - position[start - count * 3 + 1]
    volume += (area / 2) * height
  }
  return Math.abs(volume)
}
