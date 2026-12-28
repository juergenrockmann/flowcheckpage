import { Group, Mesh, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, ShadowMaterial } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import oak from './models/oak.webp'
import oakEnd from './models/oak-end.webp'
import plaster from './models/plaster.webp'
import { contactShadow } from './shadows.js'
import { loadColors } from './textures.js'

export const FLOOR = -1.02
const DEPTH = 2.6
const BOARD = { height: 0.2, length: 3.1, edge: 0.018 }
const PLINTH = { inset: 0.13, edge: 0.02, tile: 1.7 }

/** Lays the pictures over the sides of a box in their real size. */
function mapBySize(geometry, sizeOf) {
  const { position, uv } = geometry.attributes
  geometry.groups.forEach(({ start, count, materialIndex }) => {
    for (let index = start; index < start + count; index++) {
      const vertex = geometry.index ? geometry.index.getX(index) : index
      const place = [position.getX(vertex), position.getY(vertex), position.getZ(vertex)]
      uv.setXY(vertex, ...sizeOf(Math.floor(materialIndex / 2), place))
    }
  })
  return geometry
}

function boardGeometry(width) {
  const geometry = new RoundedBoxGeometry(width, BOARD.height, DEPTH, 4, BOARD.edge)
  return mapBySize(geometry, (axis, [x, y, z]) => {
    if (axis === 0) return [z / DEPTH + 0.5, y / 0.325 + 0.6]
    const along = x / BOARD.length + width * 0.37
    return axis === 1 ? [along, 0.5 - z / DEPTH] : [along + 0.3, y / DEPTH + 0.918]
  })
}

function plinthGeometry(width, height) {
  const size = [width - 2 * PLINTH.inset, height, DEPTH - 2 * PLINTH.inset]
  return mapBySize(new RoundedBoxGeometry(...size, 3, PLINTH.edge), (axis, [x, y, z]) =>
    (axis === 0 ? [z, y] : axis === 1 ? [x, z] : [x, y]).map((value) => value / PLINTH.tile),
  )
}

function shadowed(geometry, material) {
  const mesh = new Mesh(geometry, material)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

/** Oak boards on plinths of plaster. The upper side of the wood is at height 0. */
export async function createTableFactory() {
  const [wood, end, wall] = await Promise.all([oak, oakEnd, plaster].map(loadColors))
  ;[wood, wall].forEach((texture) => {
    texture.wrapS = RepeatWrapping
    texture.wrapT = RepeatWrapping
  })
  // The dark pores are lower than the wood around them, so the picture is also the relief.
  const oiled = { roughness: 0.62, bumpScale: 0.7 }
  const side = new MeshStandardMaterial({ map: wood, bumpMap: wood, ...oiled })
  const cut = new MeshStandardMaterial({ map: end, bumpMap: end, ...oiled, roughness: 0.75 })
  const chalk = new MeshStandardMaterial({ map: wall, bumpMap: wall, bumpScale: 1.5, roughness: 0.92 })
  const height = -FLOOR - BOARD.height

  return (width, x) => {
    const board = shadowed(boardGeometry(width), [cut, cut, side, side, side, side])
    board.position.y = -BOARD.height / 2
    const plinth = shadowed(plinthGeometry(width, height), chalk)
    plinth.position.y = -BOARD.height - height / 2
    const contact = contactShadow(width - 2 * PLINTH.inset, DEPTH - 2 * PLINTH.inset, {
      spread: 0.9,
      strength: 0.42,
    })
    contact.position.y = FLOOR + 0.003
    const table = new Group()
    table.add(board, plinth, contact)
    table.position.x = x
    return table
  }
}

/** The colored paper of the studio is the page itself. Only the shadows on it are drawn. */
export function createFloor() {
  const floor = new Mesh(new PlaneGeometry(60, 30), new ShadowMaterial({ opacity: 0.2 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = FLOOR
  floor.receiveShadow = true
  return floor
}
