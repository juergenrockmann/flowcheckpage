import { Group, Mesh, MeshStandardMaterial, ObjectSpaceNormalMap } from 'three'
import { FRONT, LABEL, VALVE, WIDTH } from './bag-layout.js'
import { readMesh } from './mesh.js'
import bagMesh from './models/bag.bin'
import bagNormals from './models/bag-normal.webp'
import bagSurface from './models/bag-surface.webp'
import { contactShadow } from './shadows.js'
import { loadValues, paintColors } from './textures.js'

const PRINT = { width: 1536, height: 1152 }
const SHADOW_SIZE = 256

/** The three coffees of the example shop and the test order. */
const COFFEES = {
  harbour: {
    color: '#c93f2b',
    name: 'Harbour',
    kind: 'Blend, 250 g',
    notes: 'Milk chocolate, hazelnut',
    art: '<path fill="#fbe9dd" d="M0 0h120v84H0z"/><circle cx="94" cy="22" r="10" fill="#f2b441"/><path d="M44 62 48 24h14l4 38z" fill="#fff"/><path d="M47.3 31h15.5l.9 9H46.4zM45.5 48h19l.9 9H44.6z" fill="#c93f2b"/><path d="M47 24h16v-3H47zM50 21v-8h10v8zM48 13l7-6 7 6z" fill="#2b2f38"/><path d="M0 62h120v22H0z" fill="#2f6f86"/><path d="M30 62c4-7 13-9 25-9s22 2 27 9z" fill="#2b2f38"/>',
  },
  fjord: {
    color: '#1b5480',
    name: 'Fjord',
    kind: 'Espresso, 250 g',
    notes: 'Dark cherry, cocoa, walnut',
    art: '<path fill="#dcebf2" d="M0 0h120v84H0z"/><circle cx="60" cy="26" r="11" fill="#f0764a"/><path d="M0 58V26l17-14 24 46z" fill="#24648d"/><path d="M120 58V20l-19-10-27 48z" fill="#154468"/><path d="m17 12 9 17-8-4-7 5-5-9zM101 10l13 7-6 7-7-5-8 6z" fill="#fff"/><path d="M0 56h120v28H0z" fill="#0f3350"/><path d="M50 62h20M44 69h32M52 76h16" stroke="#f0764a" stroke-width="2.5" stroke-linecap="round"/>',
  },
  // The test order of FlowCheck
  test: {
    color: '#1d2533',
    name: 'FlowCheck',
    kind: 'Test order',
    notes: 'Checks the way to checkout',
    maker: 'NOT FOR DRINKING',
    art: '<path fill="#3f5fd6" d="M0 0h120v84H0z"/><path d="M12 44h24l14-28 18 54 14-26h26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  dune: {
    color: '#b47714',
    name: 'Dune',
    kind: 'Filter, 250 g',
    notes: 'Apricot, honey, black tea',
    art: '<path fill="#fdf0cf" d="M0 0h120v84H0z"/><circle cx="34" cy="26" r="13" fill="#e2572f"/><path d="M0 50c22-14 42-14 62-3s38 8 58-7v44H0z" fill="#f0bb45"/><path d="M0 66c26-14 48-10 70 0s34 6 50-4v22H0z" fill="#b87708"/>',
  },
}

/** The paper label with the print of the roastery. */
const labelSvg = ({ color, name, kind, notes, maker = 'NORDKAFFEE ROASTERY', art }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="864" height="1008" viewBox="0 0 108 126" preserveAspectRatio="none">
    <path fill="#f6f2ea" d="M0 0h108v126H0z"/>
    <svg x="4" y="4" width="100" height="70" viewBox="0 0 120 84">${art}</svg>
    <g font-family="Avenir Next, Segoe UI, sans-serif" fill="#1a2028">
      <text x="5" y="92" font-size="16" font-weight="700" letter-spacing="-.3">${name}</text>
      <text x="5" y="102" font-size="7.6">${kind}</text>
      <path d="M5 107.5h98" stroke="#1a2028" stroke-width=".35"/>
      <text x="5" y="115" font-size="4.6" opacity=".8">${notes}</text>
      <text x="5" y="121" font-size="3.4" letter-spacing=".5" opacity=".7">${maker}</text>
    </g>
    <circle cx="99" cy="100" r="3.6" fill="${color}"/>
  </svg>`

async function printOf(coffee) {
  const label = new Image()
  label.src = `data:image/svg+xml,${encodeURIComponent(labelSvg(coffee))}`
  await label.decode()
  return paintColors(PRINT.width, PRINT.height, (context, width, height) => {
    const x = (along) => (FRONT.left + (along / WIDTH) * (FRONT.right - FRONT.left)) * width
    const y = (flat) => (1 - flat) * height
    context.fillStyle = coffee.color
    context.fillRect(0, 0, width, height)
    context.drawImage(
      label,
      x(LABEL.left),
      y(LABEL.top),
      x(LABEL.right) - x(LABEL.left),
      y(LABEL.bottom) - y(LABEL.top),
    )
    paintValve(context, { x: x(VALVE.along), y: y(VALVE.flat), radius: VALVE.radius * height })
  })
}

/** The valve lets out the gas of fresh coffee through five small holes. */
function paintValve(context, { x, y, radius }) {
  const stretch = (FRONT.right - FRONT.left) * PRINT.width / WIDTH / PRINT.height
  const dot = (dx, dy, size, color) => {
    context.fillStyle = color
    context.beginPath()
    context.ellipse(x + dx * stretch, y + dy, size * stretch, size, 0, 0, Math.PI * 2)
    context.fill()
  }
  dot(0, 0, radius, 'rgb(0 0 0 / .22)')
  for (let hole = 0; hole < 5; hole++) {
    const angle = (hole / 5) * Math.PI * 2
    dot(Math.sin(angle) * radius * 0.5, Math.cos(angle) * radius * 0.5, radius * 0.07, '#0a0a0a')
  }
}

/** Returns a function that creates bags sharing one shape and one print per coffee. */
export async function createBagFactory() {
  const geometry = readMesh(bagMesh)
  const [normalMap, surface] = await Promise.all([bagNormals, bagSurface].map(loadValues))
  const materials = Object.fromEntries(
    await Promise.all(
      Object.entries(COFFEES).map(async ([id, coffee]) => [
        id,
        new MeshStandardMaterial({
          map: await printOf(coffee),
          normalMap,
          normalMapType: ObjectSpaceNormalMap,
          aoMap: surface,
          roughnessMap: surface,
          metalnessMap: surface,
          roughness: 1,
          metalness: 1,
        }),
      ]),
    ),
  )
  return (coffee) => {
    const mesh = new Mesh(geometry, materials[coffee])
    mesh.castShadow = true
    mesh.receiveShadow = true
    const bag = new Group()
    bag.add(mesh, contactShadow(0.61, 0.3, { spread: 0.16, strength: 0.95 }))
    return bag
  }
}
