import {
  BackSide,
  BoxGeometry,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SphereGeometry,
} from 'three'

const BLUR = 0.03

/** Lamps of the studio: a large window on the left, a narrow strip on the right and a soft one above. */
const LAMPS = [
  { size: [5, 5], place: [-6, 3.6, 3.2], light: 11, color: '#fff4e6' },
  { size: [1.1, 6], place: [6.4, 2.6, 1.4], light: 7, color: '#eef3ff' },
  { size: [12, 7], place: [0, 7, -0.5], light: 3.2, color: '#ffffff' },
  { size: [6, 2], place: [0, 2.5, 8], light: 1.6, color: '#ffffff' },
  { size: [9, 4], place: [0, 3, -8], light: 1.8, color: '#ffffff' },
]

/** Light and reflections come from a photo studio, which is only used to calculate them. */
export function createStudioLight(renderer) {
  const studio = new Scene()
  const room = new Mesh(
    new SphereGeometry(12, 32, 16),
    new MeshBasicMaterial({ color: '#a9acb2', side: BackSide }),
  )
  studio.add(room)
  const floor = new Mesh(new BoxGeometry(20, 0.1, 20), new MeshBasicMaterial({ color: '#8d857a' }))
  floor.position.y = -1.6
  studio.add(floor)
  LAMPS.forEach(({ size, place, light, color }) => {
    const material = new MeshBasicMaterial({ color })
    material.color.multiplyScalar(light)
    const lamp = new Mesh(new PlaneGeometry(...size), material)
    lamp.position.set(...place)
    lamp.lookAt(0, 0.5, 0)
    studio.add(lamp)
  })
  const generator = new PMREMGenerator(renderer)
  const { texture } = generator.fromScene(studio, BLUR)
  generator.dispose()
  return texture
}
