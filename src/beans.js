import {
  Color,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  MeshPhysicalMaterial,
  Object3D,
  SphereGeometry,
} from 'three'
import { contactShadow } from './shadows.js'

/** A roasted bean is about 11 x 8 x 5 mm. One unit is 195 mm. */
const LENGTH = 0.0285
const WIDTH = 0.0215
const HEIGHT = 0.0155
const ROAST = new Color('#4a2814')
const SKIN = new Color('#8d6238')

/** Loose beans beside the way of the bags: place, turn and whether the bean shows its crease. */
const PILES = [
  { x: -2.32, z: 1.06, count: 13, spread: 0.2 },
  { x: -0.72, z: 1.1, count: 7, spread: 0.17 },
  { x: 0.95, z: 0.15, count: 6, spread: 0.16 },
  { x: 3.35, z: 1.12, count: 7, spread: 0.17 },
  { x: 5.05, z: 0.1, count: 5, spread: 0.15 },
  { x: 7.35, z: 1.08, count: 8, spread: 0.18 },
  { x: 9.35, z: 0.2, count: 5, spread: 0.14 },
]

const scatter = (index) => (Math.sin(index * 127.1 + 11.7) * 43758.5453) % 1

function beanGeometry() {
  const geometry = new SphereGeometry(1, 36, 24)
  const { position } = geometry.attributes
  const colors = []
  for (let index = 0; index < position.count; index++) {
    const ball = [position.getX(index), position.getY(index), position.getZ(index)]
    // The ends are blunter than those of an egg.
    const blunt = 1 / Math.sqrt(1 - 0.42 * ball[0] ** 2 * (1 - ball[0] ** 2) * 2)
    const [x, y, z] = [ball[0], ball[1] * blunt, ball[2] * blunt]
    // One side is flat and has a crease that swings like an S.
    const below = y < 0 ? 0.42 : 1
    const fromCrease = Math.abs(z - 0.13 * Math.sin(x * 2.6))
    const crease = y < 0 ? Math.exp(-((fromCrease / 0.13) ** 2)) * (1 - x ** 6) : 0
    const uneven = 1 + 0.025 * Math.sin(x * 7 + z * 5) + 0.02 * Math.sin(z * 11 - x * 4)
    position.setXYZ(
      index,
      x * LENGTH * uneven,
      (y * below + crease * 0.3) * HEIGHT,
      z * WIDTH * uneven * (1 - 0.1 * x * x),
    )
    const color = ROAST.clone().lerp(SKIN, crease ** 3 * 0.6)
    color.multiplyScalar(1 - 0.55 * crease * (1 - crease ** 3))
    colors.push(color.r, color.g, color.b)
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return geometry
}

export function createBeans() {
  const count = PILES.reduce((sum, pile) => sum + pile.count, 0)
  const roasted = new MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.5,
    clearcoat: 0.35,
    clearcoatRoughness: 0.4,
  })
  const beans = new InstancedMesh(beanGeometry(), roasted, count)
  beans.castShadow = true
  beans.receiveShadow = true
  const blob = contactShadow(LENGTH * 1.5, WIDTH * 1.4, { spread: 0.03, strength: 0.8 })
  const shadows = new InstancedMesh(blob.geometry.rotateX(-Math.PI / 2), blob.material, count)
  const bean = new Object3D()
  let index = 0
  PILES.forEach((pile) => {
    for (let place = 0; place < pile.count; place++) {
      const angle = place * 2.4 + pile.x
      const away = pile.spread * Math.sqrt((place + 0.4) / pile.count)
      const creaseUp = scatter(index) > -0.2
      bean.position.set(
        pile.x + Math.cos(angle) * away * 1.5,
        HEIGHT * (creaseUp ? 0.96 : 0.42),
        pile.z + Math.sin(angle) * away,
      )
      bean.rotation.set(creaseUp ? Math.PI + scatter(index + 90) * 0.25 : 0, scatter(index + 40) * Math.PI, 0)
      bean.scale.setScalar(1.05 + 0.14 * scatter(index + 7))
      bean.updateMatrix()
      beans.setMatrixAt(index, bean.matrix)
      bean.position.y = 0.0025
      bean.rotation.x = 0
      bean.updateMatrix()
      shadows.setMatrixAt(index, bean.matrix)
      beans.setColorAt(index, new Color().setScalar(0.92 + 0.2 * scatter(index + 23)))
      index++
    }
  })
  beans.frustumCulled = false
  shadows.frustumCulled = false
  const group = new Group()
  group.add(shadows, beans)
  return group
}
