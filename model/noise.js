/** Repeatable random numbers, so that a model always comes out the same. */
export function randomFrom(seed) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

const fade = (share) => share * share * share * (share * (share * 6 - 15) + 10)

function corner(x, y, z, seed) {
  let hash = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647) ^ Math.imul(seed, 1274126177)
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177)
  hash = Math.imul(hash ^ (hash >>> 16), 2246822519)
  return ((hash ^ (hash >>> 13)) >>> 0) / 2147483648 - 1
}

/** Smooth noise between -1 and 1. */
export function noise(x, y, z = 0, seed = 1) {
  const [ix, iy, iz] = [Math.floor(x), Math.floor(y), Math.floor(z)]
  const [u, v, w] = [fade(x - ix), fade(y - iy), fade(z - iz)]
  const line = (dy, dz) => {
    const a = corner(ix, iy + dy, iz + dz, seed)
    return a + (corner(ix + 1, iy + dy, iz + dz, seed) - a) * u
  }
  const plane = (dz) => {
    const a = line(0, dz)
    return a + (line(1, dz) - a) * v
  }
  const near = plane(0)
  return near + (plane(1) - near) * w
}

/** Several layers of noise, each finer and weaker than the one before. */
export function layeredNoise(x, y, z, layers, seed = 1) {
  let sum = 0
  let weight = 0.5
  let scale = 1
  for (let layer = 0; layer < layers; layer++) {
    sum += weight * noise(x * scale, y * scale, z * scale, seed + layer * 17)
    weight *= 0.5
    scale *= 2.03
  }
  return sum
}

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
export const smooth = (from, to, value) => {
  const share = clamp((value - from) / (to - from))
  return share * share * (3 - 2 * share)
}
