import { clamp, layeredNoise, noise, randomFrom, smooth } from './noise.js'
import { savePicture } from './output.js'

/** A glued oak board. One unit is 195 mm, so a stave is about 8 cm wide. */
const BOARD = { length: 3.1, depth: 2.6 }
const STAVES = 6
const TOP = { width: 2048, height: 1718 }
const END = { width: 768, height: 96 }
const END_HEIGHT = 0.325

const EARLY = [214, 187, 151]
const LATE = [178, 142, 103]
const PORE = [112, 82, 56]
const GLUE = [104, 74, 48]

const mixColor = (from, to, share) => from.map((value, axis) => value + (to[axis] - value) * share)

/** Every stave was sawn from another place of a trunk. */
const staves = Array.from({ length: STAVES }, (_, index) => {
  const random = randomFrom(index * 91 + 7)
  return {
    seed: index * 31 + 3,
    joint: random() * BOARD.length,
    heart: [-0.25 - random() * 1.1, (random() - 0.5) * 1.1],
    rings: 42 + random() * 22,
    tone: 0.9 + random() * 0.15,
    warmth: (random() - 0.5) * 9,
  }
})

/** Color of the wood at a place inside of the board. */
function woodAt(x, y, z) {
  const width = BOARD.depth / STAVES
  const index = Math.min(STAVES - 1, Math.floor(z / width))
  const stave = staves[index]
  const across = z - (index + 0.5) * width
  const along = (x - stave.joint + BOARD.length) % BOARD.length
  const bend = 0.035 * noise(along * 0.8, 0, 0, stave.seed) + 0.006 * noise(along * 2.6, across * 2, 0, stave.seed + 1)
  const radius =
    Math.hypot(y - stave.heart[0] + bend, across - stave.heart[1] + bend * 0.6) +
    0.004 * layeredNoise(along * 2, across * 14, y * 14, 3, stave.seed + 2)
  const ring = radius * stave.rings
  const year = Math.floor(ring)
  const season = ring - year
  const strength = 0.55 + 0.45 * noise(year * 7.3, 0.5, 0.5, stave.seed + 3)

  const late = smooth(0.35, 0.93, season) * (1 - smooth(0.95, 1, season)) * strength
  let color = mixColor(EARLY, LATE, late * 0.72)

  const fibre = layeredNoise(along * 6, across * 190, y * 190, 3, stave.seed + 4)
  color = color.map((value) => value * (1 + 0.13 * fibre))
  // Oak has large pores in the wood of spring. Cut lengthwise, they are short dark lines.
  const pore = smooth(0.22, 0.6, noise(along * 26, across * 400, y * 400, stave.seed + 5))
  color = mixColor(color, PORE, pore * (0.12 + 0.62 * smooth(0.5, 0.05, season)))
  const cloud = layeredNoise(along * 1.3, across * 4, y * 4, 2, stave.seed + 6)
  color = color.map((value) => value * stave.tone * (1 + 0.09 * cloud))
  color[0] += stave.warmth
  color[2] -= stave.warmth

  const fromEdge = Math.min(across + width / 2, width / 2 - across)
  const fromJoint = Math.min(along, BOARD.length - along)
  const glue = smooth(0.0028, 0.0008, Math.min(fromEdge, fromJoint))
  return mixColor(color, GLUE, glue * 0.75)
}

function paint({ width, height }, colorAt) {
  const pixels = Buffer.alloc(width * height * 3)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const color = colorAt((x + 0.5) / width, (y + 0.5) / height)
      color.forEach((value, axis) => {
        pixels[(y * width + x) * 3 + axis] = Math.round(clamp(value, 0, 255))
      })
    }
  }
  return pixels
}

export async function buildWood() {
  const top = paint(TOP, (u, v) => woodAt(u * BOARD.length, 0, v * BOARD.depth))
  // On the cut end the rings show, and the wood is darker because it takes more oil.
  const end = paint(END, (u, v) =>
    woodAt(0.31, -v * END_HEIGHT, u * BOARD.depth).map((value) => value * 0.86),
  )
  await Promise.all([
    savePicture('oak.webp', top, TOP, { quality: 74 }),
    savePicture('oak-end.webp', end, END, { quality: 74 }),
  ])
}
