import { randomFrom } from './noise.js'

const LEAF_SIZE = 6
const RAY_START = 0.004

/** Finds out how much of the surroundings a point sees. The ground takes away half of the light it covers. */
export function createOcclusion({ positions, indices }) {
  const triangles = Array.from({ length: indices.length / 3 }, (_, index) => index)
  const corners = (triangle) => [0, 1, 2].map((corner) => indices[triangle * 3 + corner] * 3)
  const center = (triangle, axis) => corners(triangle).reduce((sum, at) => sum + positions[at + axis], 0)

  function buildNode(members) {
    const low = [Infinity, Infinity, Infinity]
    const high = [-Infinity, -Infinity, -Infinity]
    for (const triangle of members) {
      for (const at of corners(triangle)) {
        for (let axis = 0; axis < 3; axis++) {
          low[axis] = Math.min(low[axis], positions[at + axis])
          high[axis] = Math.max(high[axis], positions[at + axis])
        }
      }
    }
    if (members.length <= LEAF_SIZE) return { low, high, members }
    const size = high.map((value, axis) => value - low[axis])
    const axis = size.indexOf(Math.max(...size))
    const sorted = members.sort((a, b) => center(a, axis) - center(b, axis))
    const middle = sorted.length >> 1
    return {
      low,
      high,
      children: [buildNode(sorted.slice(0, middle)), buildNode(sorted.slice(middle))],
    }
  }
  const root = buildNode(triangles)

  function hitsTriangle(triangle, origin, way) {
    const [a, b, c] = corners(triangle)
    const e1 = [0, 1, 2].map((axis) => positions[b + axis] - positions[a + axis])
    const e2 = [0, 1, 2].map((axis) => positions[c + axis] - positions[a + axis])
    const px = way[1] * e2[2] - way[2] * e2[1]
    const py = way[2] * e2[0] - way[0] * e2[2]
    const pz = way[0] * e2[1] - way[1] * e2[0]
    const determinant = e1[0] * px + e1[1] * py + e1[2] * pz
    if (Math.abs(determinant) < 1e-12) return false
    const tx = origin[0] - positions[a]
    const ty = origin[1] - positions[a + 1]
    const tz = origin[2] - positions[a + 2]
    const u = (tx * px + ty * py + tz * pz) / determinant
    if (u < 0 || u > 1) return false
    const qx = ty * e1[2] - tz * e1[1]
    const qy = tz * e1[0] - tx * e1[2]
    const qz = tx * e1[1] - ty * e1[0]
    const v = (way[0] * qx + way[1] * qy + way[2] * qz) / determinant
    if (v < 0 || u + v > 1) return false
    return (e2[0] * qx + e2[1] * qy + e2[2] * qz) / determinant > 0
  }

  function hits(node, origin, way) {
    let near = 0
    let far = Infinity
    for (let axis = 0; axis < 3; axis++) {
      const inverse = 1 / way[axis]
      const a = (node.low[axis] - origin[axis]) * inverse
      const b = (node.high[axis] - origin[axis]) * inverse
      near = Math.max(near, Math.min(a, b))
      far = Math.min(far, Math.max(a, b))
    }
    if (near > far) return false
    if (node.members) return node.members.some((triangle) => hitsTriangle(triangle, origin, way))
    return hits(node.children[0], origin, way) || hits(node.children[1], origin, way)
  }

  return function lightAt(point, normal, { rays, ground = 0.5, seed }) {
    const random = randomFrom(seed)
    const origin = point.map((value, axis) => value + normal[axis] * RAY_START)
    let light = 0
    for (let ray = 0; ray < rays; ray++) {
      // A random direction around the normal: a point on a ball that touches the surface
      const z = random() * 2 - 1
      const angle = random() * Math.PI * 2
      const ring = Math.sqrt(1 - z * z)
      const way = [
        normal[0] + ring * Math.cos(angle),
        normal[1] + z,
        normal[2] + ring * Math.sin(angle),
      ].map((value) => value + 1e-7)
      if (hits(root, origin, way)) continue
      light += way[1] < 0 ? ground : 1
    }
    return light / rays
  }
}
