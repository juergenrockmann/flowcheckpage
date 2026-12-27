import {
  BufferGeometry,
  CanvasTexture,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshStandardMaterial,
  SRGBColorSpace,
} from 'three'

export const BAG_HEIGHT = 1
const WIDTH = 0.72
const TEXTURE = { width: 512, height: 712 }
const RING = 56
const LEVELS = 40

/** The three coffees of the example shop and the test order. */
export const COFFEES = {
  harbour: {
    color: '#c93f2b',
    name: 'Harbour',
    kind: 'Blend, 250 g',
    art: '<path fill="#fbe9dd" d="M0 0h120v84H0z"/><circle cx="94" cy="22" r="10" fill="#f2b441"/><path d="M44 62 48 24h14l4 38z" fill="#fff"/><path d="M47.3 31h15.5l.9 9H46.4zM45.5 48h19l.9 9H44.6z" fill="#c93f2b"/><path d="M47 24h16v-3H47zM50 21v-8h10v8zM48 13l7-6 7 6z" fill="#2b2f38"/><path d="M0 62h120v22H0z" fill="#2f6f86"/><path d="M30 62c4-7 13-9 25-9s22 2 27 9z" fill="#2b2f38"/>',
  },
  fjord: {
    color: '#1b5480',
    name: 'Fjord',
    kind: 'Espresso, 250 g',
    art: '<path fill="#dcebf2" d="M0 0h120v84H0z"/><circle cx="60" cy="26" r="11" fill="#f0764a"/><path d="M0 58V26l17-14 24 46z" fill="#24648d"/><path d="M120 58V20l-19-10-27 48z" fill="#154468"/><path d="m17 12 9 17-8-4-7 5-5-9zM101 10l13 7-6 7-7-5-8 6z" fill="#fff"/><path d="M0 56h120v28H0z" fill="#0f3350"/><path d="M50 62h20M44 69h32M52 76h16" stroke="#f0764a" stroke-width="2.5" stroke-linecap="round"/>',
  },
  // The test order of FlowCheck
  test: {
    color: '#1d2533',
    name: 'FlowCheck',
    kind: 'Test order',
    art: '<path fill="#3f5fd6" d="M0 0h120v84H0z"/><path d="M12 44h24l14-28 18 54 14-26h26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  dune: {
    color: '#b47714',
    name: 'Dune',
    kind: 'Filter, 250 g',
    art: '<path fill="#fdf0cf" d="M0 0h120v84H0z"/><circle cx="34" cy="26" r="13" fill="#e2572f"/><path d="M0 50c22-14 42-14 62-3s38 8 58-7v44H0z" fill="#f0bb45"/><path d="M0 66c26-14 48-10 70 0s34 6 50-4v22H0z" fill="#b87708"/>',
  },
}

const labelSvg = ({ color, name, kind, art }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${TEXTURE.width}" height="${TEXTURE.height}" viewBox="0 0 144 200">
    <path fill="${color}" d="M0 0h144v200H0z"/>
    <path fill="#000" opacity=".16" d="M0 0h144v27H0z"/>
    <path d="M0 14h144" stroke="#fff" stroke-width="1" opacity=".35"/>
    <circle cx="72" cy="40" r="3.5" fill="#000" opacity=".35"/>
    <path fill="#fff" d="M18 56h108v116H18z"/>
    <svg x="18" y="56" width="108" height="75.6" viewBox="0 0 120 84">${art}</svg>
    <g font-family="Avenir Next, Segoe UI, sans-serif" fill="#14222e">
      <text x="26" y="150" font-size="14" font-weight="700">${name}</text>
      <text x="26" y="163" font-size="9.5">${kind}</text>
    </g>
  </svg>`

async function labelTexture(coffee) {
  const image = new Image()
  image.src = `data:image/svg+xml,${encodeURIComponent(labelSvg(coffee))}`
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = TEXTURE.width
  canvas.height = TEXTURE.height
  canvas.getContext('2d').drawImage(image, 0, 0)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** Half the depth of the bag: full of beans below, pressed flat where it is folded. */
function halfDepth(height) {
  const filled = 0.21 * (1 - 0.1 * height)
  const shoulder = clampedCurve((height - 0.55) / 0.31)
  return filled * (1 - shoulder) + 0.022 * shoulder
}

const clampedCurve = (share) => {
  const value = Math.min(1, Math.max(0, share))
  return value * value * (3 - 2 * value)
}

/** Small creases of the paper. They fade out on the label, which stays smooth. */
const crease = (angle, height) =>
  0.008 * Math.sin(height * 17 + Math.sin(angle * 2) * 3) * Math.abs(Math.cos(angle)) +
  0.005 * Math.sin(angle * 5 + height * 9)

function point(angle, height) {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const corner = 0.42
  const base = Math.min(1, 0.9 + height * 3)
  const x = Math.sign(cos) * Math.abs(cos) ** corner * (WIDTH / 2) * base * (1 - 0.05 * height)
  const z = Math.sign(sin) * Math.abs(sin) ** corner * halfDepth(height) * base
  const bend = height < 0.86 ? crease(angle, height) : 0
  return [x + bend * cos, height * BAG_HEIGHT, z + bend * sin]
}

function bagGeometry() {
  const positions = []
  const uvs = []
  const indices = []
  for (let level = 0; level <= LEVELS; level++) {
    const height = level / LEVELS
    for (let step = 0; step <= RING; step++) {
      const [x, y, z] = point((step / RING) * Math.PI * 2, height)
      positions.push(x, y, z)
      // The label is projected from the front. The back shows only the color of the bag.
      uvs.push(z >= 0 ? x / WIDTH + 0.5 : 0.03, height)
    }
  }
  for (let level = 0; level < LEVELS; level++) {
    for (let step = 0; step < RING; step++) {
      const a = level * (RING + 1) + step
      const b = a + RING + 1
      indices.push(a, b, a + 1, b, b + 1, a + 1)
    }
  }
  const top = positions.length / 3
  positions.push(0, BAG_HEIGHT, 0)
  uvs.push(0.03, 1)
  for (let step = 0; step < RING; step++) {
    const start = LEVELS * (RING + 1) + step
    indices.push(start, top, start + 1)
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

/** Returns a function that creates bags sharing one shape and one picture per coffee. */
export async function createBagFactory() {
  const geometry = bagGeometry()
  const materials = Object.fromEntries(
    await Promise.all(
      Object.entries(COFFEES).map(async ([id, coffee]) => [
        id,
        new MeshStandardMaterial({ map: await labelTexture(coffee), roughness: 0.62 }),
      ]),
    ),
  )
  return (coffee) => {
    const mesh = new Mesh(geometry, materials[coffee])
    mesh.castShadow = true
    const bag = new Group()
    bag.add(mesh)
    return bag
  }
}
