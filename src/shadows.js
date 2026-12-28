import { CanvasTexture, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'

const PIXELS = 128

/** The dark, soft edge where a thing touches the surface below it. A shadow map is too coarse for it. */
export function contactShadow(width, depth, { spread, strength }) {
  const outer = [width + 2 * spread, depth + 2 * spread]
  const canvas = document.createElement('canvas')
  canvas.width = PIXELS
  canvas.height = PIXELS
  const context = canvas.getContext('2d')
  const image = context.createImageData(PIXELS, PIXELS)
  const outside = (share, size, length) => Math.max(0, Math.abs(share - 0.5) * size - length / 2)
  for (let index = 0; index < PIXELS * PIXELS; index++) {
    const x = ((index % PIXELS) + 0.5) / PIXELS
    const y = (Math.floor(index / PIXELS) + 0.5) / PIXELS
    const away = Math.hypot(outside(x, outer[0], width), outside(y, outer[1], depth)) / spread
    image.data[index * 4 + 3] = 255 * Math.max(0, 1 - away) ** 2.4
  }
  context.putImageData(image, 0, 0)
  const material = new MeshBasicMaterial({
    map: new CanvasTexture(canvas),
    color: '#1c1410',
    transparent: true,
    opacity: strength,
    depthWrite: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  })
  const shadow = new Mesh(new PlaneGeometry(...outer), material)
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.002
  return shadow
}
