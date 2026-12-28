import { layeredNoise, smooth } from './noise.js'
import { savePicture } from './output.js'

const SIZE = 512

/** Noise that repeats without a seam: every place is a mix of the pictures around it. */
function seamless(x, y, sample) {
  const [u, v] = [smooth(0, 1, x), smooth(0, 1, y)]
  const row = (dy) => sample(x, y - dy) * (1 - u) + sample(x - 1, y - dy) * u
  return row(0) * (1 - v) + row(1) * v
}

/** Fine plaster, smoothed by hand, with a few open pores. */
export async function buildPlaster() {
  const pixels = Buffer.alloc(SIZE * SIZE * 3)
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const value = seamless(x / SIZE, y / SIZE, (u, v) => {
        const strokes = layeredNoise(u * 5, v * 9, 1, 5, 3)
        const pore = smooth(0.52, 0.66, layeredNoise(u * 46, v * 46, 2, 2, 8))
        return 226 + strokes * 15 + layeredNoise(u * 120, v * 120, 3, 2, 5) * 9 - pore * 34
      })
      pixels.fill(Math.round(value), (y * SIZE + x) * 3, (y * SIZE + x) * 3 + 3)
    }
  }
  await savePicture('plaster.webp', pixels, { width: SIZE, height: SIZE }, { quality: 70 })
}
