import { Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import brokenCartPage from './pages/cart-broken.webp'
import cartPage from './pages/cart.webp'
import orderPage from './pages/order.webp'
import shopPage from './pages/shop.webp'
import { contactShadow } from './shadows.js'
import { paintColors } from './textures.js'

const PAGE = { width: 1000, height: 640 }
const TOOLBAR = 62
const SCREEN = { width: 2.5, height: (2.5 * (PAGE.height + TOOLBAR)) / PAGE.width }
const BEZEL = 0.035
const BOTTOM = 0.3
const BACK = -0.55
const SCREEN_LIGHT = 0.92

/** The page of the shop inside of a browser. */
async function screenPicture(url) {
  const page = new Image()
  page.src = url
  await page.decode()
  return paintColors(PAGE.width, PAGE.height + TOOLBAR, (context, width) => {
    context.fillStyle = '#e4e6ea'
    context.fillRect(0, 0, width, TOOLBAR)
    ;['#ec6a5e', '#f4bf4f', '#61c554'].forEach((color, index) => {
      context.fillStyle = color
      context.beginPath()
      context.arc(30 + index * 25, TOOLBAR / 2, 7.5, 0, Math.PI * 2)
      context.fill()
    })
    context.fillStyle = '#fff'
    context.beginPath()
    context.roundRect(width * 0.28, 13, width * 0.44, TOOLBAR - 26, 9)
    context.fill()
    context.fillStyle = '#4a5160'
    context.font = '500 19px "Avenir Next", "Segoe UI", sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText('nordkaffee.example', width / 2, TOOLBAR / 2 + 1)
    context.drawImage(page, 0, TOOLBAR, PAGE.width, PAGE.height)
  })
}

export async function loadPages() {
  const [shop, cart, brokenCart, order] = await Promise.all(
    [shopPage, cartPage, brokenCartPage, orderPage].map(screenPicture),
  )
  return { shop, cart, brokenCart, order }
}

function part(size, radius, material, place) {
  const mesh = new Mesh(new RoundedBoxGeometry(...size, 5, radius), material)
  mesh.position.set(...place)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

/** A monitor with a thin case of aluminium, a sheet of black glass and a bent foot. */
export function createMonitor(picture, x) {
  const aluminium = new MeshStandardMaterial({ color: '#dfe1e4', metalness: 0.85, roughness: 0.46 })
  const glass = new MeshPhysicalMaterial({ color: '#07080a', roughness: 0.12, clearcoat: 1 })
  const screen = new MeshStandardMaterial({
    color: '#000000',
    emissive: '#ffffff',
    emissiveMap: picture,
    emissiveIntensity: SCREEN_LIGHT,
    roughness: 0.34,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  })
  const width = SCREEN.width + 2 * BEZEL
  const height = SCREEN.height + 2 * BEZEL
  const middle = BOTTOM + height / 2
  const picturePlane = new Mesh(new PlaneGeometry(SCREEN.width, SCREEN.height), screen)
  picturePlane.position.set(0, middle, 0.0375)

  const neck = part([0.62, 0.95, 0.035], 0.017, aluminium, [0, 0.45, -0.13])
  neck.rotation.x = 0.13
  const monitor = new Group()
  monitor.add(
    part([width + 0.012, height + 0.012, 0.05], 0.024, aluminium, [0, middle, 0]),
    part([width - 0.004, height - 0.004, 0.03], 0.012, glass, [0, middle, 0.0215]),
    picturePlane,
    neck,
    part([0.62, 0.03, 0.62], 0.0145, aluminium, [0, 0.015, 0.06]),
    contactShadow(0.6, 0.6, { spread: 0.14, strength: 0.7 }).translateY(-0.06),
  )
  monitor.position.set(x, 0, BACK)
  monitor.userData.show = (next) => (screen.emissiveMap = next)
  return monitor
}
