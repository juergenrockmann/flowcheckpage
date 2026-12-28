import { Group, Mesh, MeshPhysicalMaterial, PlaneGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { paintColors } from './textures.js'

const SIZE = { width: 1.17, height: 0.17, depth: 0.88 }

/** A button of the shop as a bridge, cast in plastic. Without it, nobody gets to the other side. */
export function createShopButton(text, x, z) {
  const plastic = new MeshPhysicalMaterial({
    color: '#2348c6',
    roughness: 0.42,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
  })
  const body = new Mesh(new RoundedBoxGeometry(SIZE.width, SIZE.height, SIZE.depth, 8, 0.036), plastic)
  body.position.y = -SIZE.height / 2
  body.castShadow = true
  body.receiveShadow = true

  const map = paintColors(512, 128, (context) => {
    context.font = '700 78px "Avenir Next", "Segoe UI", sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillStyle = '#fff'
    context.fillText(text, 256, 66)
  })
  const print = new Mesh(
    new PlaneGeometry(1.04, 0.26),
    new MeshPhysicalMaterial({
      map,
      transparent: true,
      depthWrite: false,
      roughness: 0.42,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  )
  print.receiveShadow = true
  print.rotation.x = -Math.PI / 2
  print.position.set(0, 0.001, 0.27)

  const button = new Group()
  button.add(body, print)
  button.position.set(x, 0, z)
  return button
}
