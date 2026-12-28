import { DEPTH, LABEL, PANELS, SEAL, VALVE, WIDTH, ZIPPER } from '../src/bag-layout.js'
import { fillBag, normalsOf, pointOn } from './foil.js'
import { clamp, layeredNoise, smooth } from './noise.js'
import { createOcclusion } from './occlusion.js'
import { savePicture, saveMesh } from './output.js'

const ROWS = 72
const COLUMNS = [44, 24, 16, 24]
const NORMALS = { width: 2048, height: 1536 }
const SURFACE = { width: 1024, height: 768 }
const RAYS = 160

const FOIL = { roughness: 0.47, metalness: 0.16 }
const PAPER = { roughness: 0.82, metalness: 0 }
const VALVE_PLASTIC = { roughness: 0.44, metalness: 0 }

const insideLabel = (along, flat, soft) =>
  smooth(LABEL.left - soft, LABEL.left + soft, along) *
  smooth(LABEL.right + soft, LABEL.right - soft, along) *
  smooth(LABEL.bottom - soft, LABEL.bottom + soft, flat) *
  smooth(LABEL.top + soft, LABEL.top - soft, flat)

/** Relief that is too fine for the simulation: weld seams, zipper, label and the skin of the foil. */
function relief(along, flat) {
  const seal = smooth(1 - SEAL - 0.002, 1 - SEAL + 0.002, flat)
  let height = seal * 0.0011 * Math.sin((flat * Math.PI * 2) / 0.0088)
  const zipper = (offset) => Math.exp(-(((flat - ZIPPER - offset) / 0.0032) ** 2))
  height += 0.0026 * (zipper(0) + zipper(0.013))

  const edge = Math.min(...[0, WIDTH, WIDTH + DEPTH, 2 * WIDTH + DEPTH].map((fold) => Math.abs(along - fold)))
  height += 0.0009 * smooth(0.02, 0.017, edge) * (1 - seal)

  const crumple = layeredNoise(along * 13, flat * 9, 7, 2, 5)
  const label = insideLabel(along, flat, 0.0012)
  height += (1 - label) * (1 - seal) * 0.0016 * crumple
  height += 0.00004 * layeredNoise(along * 260, flat * 260, 1, 2, 9) * (1 - label)
  height += label * (0.0016 + 0.00009 * layeredNoise(along * 330, flat * 210, 2, 3, 11))

  const fromValve = Math.hypot(along - VALVE.along, flat - VALVE.flat) / VALVE.radius
  if (fromValve < 1.4) {
    height += 0.0024 * smooth(1.06, 0.94, fromValve) - 0.0011 * smooth(0.8, 0.7, fromValve)
    height += 0.0009 * smooth(0.36, 0.3, fromValve)
  }
  return height
}

function materialAt(along, flat) {
  const wear = 0.07 * layeredNoise(along * 14, flat * 14, 4, 4, 21)
  const label = insideLabel(along, flat, 0.001)
  const valve = smooth(1.03, 0.97, Math.hypot(along - VALVE.along, flat - VALVE.flat) / VALVE.radius)
  const blend = (key) => {
    const ground = FOIL[key] + (PAPER[key] - FOIL[key]) * label
    return ground + (VALVE_PLASTIC[key] - ground) * valve
  }
  return { roughness: clamp(blend('roughness') + wear), metalness: blend('metalness') }
}

/** Calls back for every picture point with its place on the flat foil. The gaps repeat the nearest edge. */
function eachPoint({ width, height }, paint) {
  for (let y = 0; y < height; y++) {
    const flat = 1 - (y + 0.5) / height
    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width
      const panel = PANELS.reduce((best, candidate) => {
        const away = ({ left, right }) => Math.max(left - u, u - right, 0)
        return away(candidate) < away(best) ? candidate : best
      })
      const share = clamp((u - panel.left) / (panel.right - panel.left))
      paint(y * width + x, panel.from + share * (panel.to - panel.from) * 0.99999, flat)
    }
  }
}

function meshOf(bag) {
  const normals = normalsOf(bag)
  const positions = []
  const uvs = []
  const surface = []
  const indices = []
  PANELS.forEach((panel, index) => {
    const first = positions.length / 3
    const columns = COLUMNS[index]
    for (let row = 0; row <= ROWS; row++) {
      for (let column = 0; column <= columns; column++) {
        const share = column / columns
        const along = (panel.from + share * (panel.to - panel.from)) % (2 * (WIDTH + DEPTH))
        positions.push(...pointOn(bag, bag.position, along, row / ROWS))
        surface.push({ normal: pointOn(bag, normals, along, row / ROWS), index, share, row })
        uvs.push(panel.left + share * (panel.right - panel.left), row / ROWS)
      }
    }
    for (let row = 0; row < ROWS; row++) {
      for (let column = 0; column < columns; column++) {
        const a = first + row * (columns + 1) + column
        const b = a + columns + 1
        indices.push(a, a + 1, b, a + 1, b + 1, b)
      }
    }
  })
  return { positions, uvs, indices, surface }
}

/** Light of the vertices, softly spread over the picture. */
function lightLookup(mesh) {
  const lightAt = createOcclusion(mesh)
  const light = mesh.surface.map(({ normal }, vertex) =>
    lightAt(mesh.positions.slice(vertex * 3, vertex * 3 + 3), normal, { rays: RAYS, seed: vertex + 1 }),
  )
  let first = 0
  const panels = PANELS.map((panel, index) => {
    const start = first
    first += (COLUMNS[index] + 1) * (ROWS + 1)
    return { ...panel, start, columns: COLUMNS[index] }
  })
  return (along, flat) => {
    const { start, columns, from, to } = panels.find((panel) => along <= panel.to)
    const x = ((along - from) / (to - from)) * columns
    const y = flat * ROWS
    const [column, row] = [Math.min(columns - 1, Math.floor(x)), Math.min(ROWS - 1, Math.floor(y))]
    const at = (dx, dy) => light[start + (row + dy) * (columns + 1) + column + dx]
    const low = at(0, 0) + (at(1, 0) - at(0, 0)) * (x - column)
    const high = at(0, 1) + (at(1, 1) - at(0, 1)) * (x - column)
    return low + (high - low) * (y - row)
  }
}

function normalPicture(bag) {
  const normals = normalsOf(bag)
  const pixels = Buffer.alloc(NORMALS.width * NORMALS.height * 3)
  const step = 0.0006
  eachPoint(NORMALS, (index, along, flat) => {
    const normal = pointOn(bag, normals, along, flat)
    const here = relief(along, flat)
    const slopeAlong = (relief(along + step, flat) - here) / step
    const slopeUp = (relief(along, flat + step) - here) / step
    // On a standing bag, "along" runs around the vertical axis.
    const flatLength = Math.hypot(normal[0], normal[2]) || 1
    const tangent = [normal[2] / flatLength, 0, -normal[0] / flatLength]
    const up = [
      normal[1] * tangent[2] - normal[2] * tangent[1],
      normal[2] * tangent[0] - normal[0] * tangent[2],
      normal[0] * tangent[1] - normal[1] * tangent[0],
    ]
    const bent = normal.map((value, axis) => value - slopeAlong * tangent[axis] - slopeUp * up[axis])
    const length = Math.hypot(...bent)
    bent.forEach((value, axis) => {
      pixels[index * 3 + axis] = Math.round(((value / length) * 0.5 + 0.5) * 255)
    })
  })
  return pixels
}

function surfacePicture(mesh) {
  const lightAt = lightLookup(mesh)
  const pixels = Buffer.alloc(SURFACE.width * SURFACE.height * 3)
  eachPoint(SURFACE, (index, along, flat) => {
    const { roughness, metalness } = materialAt(along, flat)
    pixels.set([lightAt(along, flat), roughness, metalness].map((value) => Math.round(value * 255)), index * 3)
  })
  return pixels
}

/** Where the seal begins, the foil bends softly and the folded sides lie between front and back. */
function smoothBelowSeal({ position, rows, count, columns, resolution }) {
  const from = Math.floor((1 - SEAL - 0.05) * resolution)
  const to = Math.min(rows - 2, Math.ceil((1 - SEAL + 0.02) * resolution))
  const isSide = (along) => (along > WIDTH && along < WIDTH + DEPTH) || along > 2 * WIDTH + DEPTH
  for (let round = 0; round < 40; round++) {
    for (let row = from; row <= to; row++) {
      for (let column = 0; column < count; column++) {
        const at = (row * count + column) * 3 + 2
        position[at] = (position[at - count * 3] + 2 * position[at] + position[at + count * 3]) / 4
      }
    }
  }
  const wide = columns.findIndex((along) => along >= WIDTH - 1e-9)
  const behind = columns.findIndex((along) => along >= WIDTH + DEPTH - 1e-9)
  for (let row = from; row < rows; row++) {
    const share = smooth(from, from + 4, row)
    columns.forEach((along, column) => {
      if (!isSide(along)) return
      const at = (row * count + column) * 3
      const across = Math.round(clamp(position[at] / WIDTH + 0.5) * wide)
      const front = position[(row * count + across) * 3 + 2]
      const back = position[(row * count + behind + wide - across) * 3 + 2]
      const between = (front + back) / 2
      const inside = between + clamp(position[at + 2] - between, -0.2, 0.2) * 0.1
      position[at + 2] += (inside - position[at + 2]) * share
    })
  }
}

/** Makes the bag one unit high and puts it in the middle. */
function standUpright(bag) {
  const { position, rows, count } = bag
  let top = 0
  for (let index = 1; index < position.length; index += 3) top = Math.max(top, position[index])
  for (let index = 0; index < rows * count * 3; index++) position[index] /= top
}

export async function buildBag(name, shape) {
  const bag = fillBag(shape)
  smoothBelowSeal(bag)
  standUpright(bag)
  const mesh = meshOf(bag)
  await Promise.all([
    saveMesh(`${name}.bin`, mesh),
    savePicture(`${name}-normal.webp`, normalPicture(bag), NORMALS, { quality: 86 }),
    savePicture(`${name}-surface.webp`, surfacePicture(mesh), SURFACE, { quality: 82 }),
  ])
}
