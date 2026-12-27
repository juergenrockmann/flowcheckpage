import {
  AmbientLight,
  CanvasTexture,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Shape,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from 'three'
import { createBagFactory } from './bag.js'
import { stageAt } from './choreography.js'
import { ease, mix, nightAt } from './timeline.js'
import shopPage from './pages/shop.webp'
import cartPage from './pages/cart.webp'
import brokenCartPage from './pages/cart-broken.webp'
import orderPage from './pages/order.webp'

const MAX_PIXEL_RATIO = 1.75
const LANE = 0.75
const STATIONS = { shop: 0, cart: 4.2, order: 8.4 }
const GLIDE_HEIGHT = 0.06
const QUEUE = ['dune', 'harbour', 'fjord', 'harbour', 'dune', 'fjord', 'harbour', 'dune', 'fjord', 'harbour', 'dune']

/** Where the camera looks (x, y, z), from how far, and from which side and height (radians). */
const CAMERA = [
  { at: -1, look: [3.1, 0.5, 0.2], distance: 15.5, side: -0.42, height: 0.3 },
  { at: 0, look: [-1.55, 0.5, LANE], distance: 3.5, side: -0.42, height: 0.1 },
  { at: 0.55, look: [0.1, 0.8, 0.2], distance: 7.6, side: -0.32, height: 0.28 },
  { at: 1, look: [4.9, 0.75, 0.2], distance: 9, side: 0.3, height: 0.3 },
  { at: 1.45, look: [8, 0.8, 0.2], distance: 7.4, side: 0.38, height: 0.24 },
  { at: 1.9, look: [5.2, 0.85, 0], distance: 7.8, side: -0.3, height: 0.26 },
  { at: 2.5, look: [5.7, 0.7, 0.3], distance: 7.8, side: -0.4, height: 0.32 },
  { at: 3.05, look: [6.2, 0.7, 0.4], distance: 7, side: -0.46, height: 0.28 },
  { at: 3.35, look: [6, 0.7, 0.4], distance: 7.6, side: -0.42, height: 0.3 },
  { at: 4, look: [4, 0.4, 0.4], distance: 15.5, side: 0.44, height: 0.42 },
  { at: 4.4, look: [4.1, 0.4, 0.4], distance: 15, side: 0.4, height: 0.4 },
  { at: 5, look: [5.9, 0.75, 0.2], distance: 8, side: 0.24, height: 0.26 },
  { at: 5.35, look: [5.9, 0.75, 0.2], distance: 8, side: 0.24, height: 0.26 },
  { at: 5.75, look: [4.3, 0.5, 0.2], distance: 16.5, side: 0.16, height: 0.34 },
  { at: 6.55, look: [4.3, 0.5, 0.2], distance: 16.5, side: 0.16, height: 0.34 },
  { at: 7, look: [4.9, 0.75, 0.2], distance: 9, side: 0.3, height: 0.3 },
  { at: 7.45, look: [4.6, 0.75, 0.1], distance: 10.5, side: 0.05, height: 0.28 },
  { at: 8, look: [4.6, 0.7, 0.2], distance: 10.5, side: -0.16, height: 0.3 },
  { at: 8.5, look: [4.8, 0.7, 0.2], distance: 10, side: -0.18, height: 0.3 },
  { at: 9, look: [5.9, 0.75, 0.3], distance: 7.6, side: -0.32, height: 0.28 },
  { at: 9.45, look: [6.2, 0.75, 0.2], distance: 9.5, side: 0, height: 0.28 },
  { at: 10, look: [8.3, 0.95, 0.2], distance: 7.2, side: 0.26, height: 0.2 },
]

/** Short notes that stick to a place in the scene for a part of the story. */
const ABOVE = 2.42
const NOTES = [
  { id: 'version', place: [STATIONS.cart, ABOVE, -0.5], from: 1.78, to: 2.72 },
  { id: 'version', place: [STATIONS.cart, ABOVE, -0.5], from: 7.44, to: 7.98 },
  { id: 'server', place: [STATIONS.cart, ABOVE, -0.5], from: 2.82, to: 5.35 },
  { id: 'missing', place: [6.3, -0.5, LANE], from: 2.8, to: 5.35 },
  { id: 'orders', place: [STATIONS.order, ABOVE, -0.5], from: 3.85, to: 4.65 },
  { id: 'step-cart', place: [2.1, -0.5, LANE], from: 7.88, to: 8.5 },
  { id: 'step-order', place: [6.3, -0.5, LANE], from: 8, to: 9.2 },
  { id: 'stop', place: [STATIONS.cart, ABOVE, -0.5], from: 8.62, to: 9.12 },
  { id: 'go', place: [STATIONS.cart, ABOVE, -0.5], from: 9.52, to: 9.85 },
  { id: 'thanks', place: [STATIONS.order, ABOVE, -0.5], from: 9.96, to: 10 },
]

function roundedBlock(width, height, depth, radius, material) {
  const shape = new Shape()
  const [x, y] = [width / 2, height / 2]
  shape.moveTo(-x + radius, -y)
  shape.lineTo(x - radius, -y).quadraticCurveTo(x, -y, x, -y + radius)
  shape.lineTo(x, y - radius).quadraticCurveTo(x, y, x - radius, y)
  shape.lineTo(-x + radius, y).quadraticCurveTo(-x, y, -x, y - radius)
  shape.lineTo(-x, -y + radius).quadraticCurveTo(-x, -y, -x + radius, -y)
  const bevel = 0.03
  const geometry = new ExtrudeGeometry(shape, {
    depth: depth - 2 * bevel,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 10,
  })
  geometry.translate(0, 0, -depth / 2 + bevel)
  const mesh = new Mesh(geometry, material)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

/** A slab that lies flat. Its upper side is at height 0. */
function slab(width, depth, thickness, radius, material) {
  const mesh = roundedBlock(width, depth, thickness, radius, material)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = -thickness / 2
  return mesh
}

async function loadPages() {
  const loader = new TextureLoader()
  const [shop, cart, brokenCart, order] = await Promise.all(
    [shopPage, cartPage, brokenCartPage, orderPage].map(async (url) => {
      const texture = await loader.loadAsync(url)
      texture.colorSpace = SRGBColorSpace
      texture.anisotropy = 8
      return texture
    }),
  )
  return { shop, cart, brokenCart, order }
}

function browserWindow(texture, x) {
  const width = 2.5
  const height = 1.6
  const frame = roundedBlock(
    width + 0.14,
    height + 0.3,
    0.12,
    0.09,
    new MeshStandardMaterial({ color: '#232b3a', roughness: 0.5 }),
  )
  const page = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture }))
  page.position.set(0, -0.08, 0.066)
  const window = new Group()
  window.add(frame, page)
  ;['#e2572f', '#f2b441', '#4aa873'].forEach((color, index) => {
    const dot = new Mesh(new PlaneGeometry(0.06, 0.06), new MeshBasicMaterial({ color }))
    dot.position.set(-width / 2 + 0.06 + index * 0.11, height / 2 + 0.03, 0.066)
    window.add(dot)
  })
  window.position.set(x, 1.14, -0.55)
  window.userData.page = page.material
  return window
}

/** A button of the shop as a bridge: without it, nobody gets to the other side. */
function buttonBridge(text, x) {
  const bridge = new Group()
  bridge.add(
    slab(1.14, 0.86, 0.16, 0.12, new MeshStandardMaterial({ color: '#3f5fd6', roughness: 0.5 })),
  )
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 128
  const context = canvas.getContext('2d')
  context.font = '700 78px "Avenir Next", "Segoe UI", sans-serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = '#fff'
  context.fillText(text, 256, 66)
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  map.anisotropy = 8
  const label = new Mesh(
    new PlaneGeometry(1.04, 0.26),
    new MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  )
  label.rotation.x = -Math.PI / 2
  label.position.set(0, 0.006, 0.26)
  bridge.add(label)
  bridge.position.set(x, 0, LANE)
  return bridge
}

/** Lets a bag glide along the lane. It lifts off a little, leans into the way and is set down softly. */
function glide(bag, { from, to, share }, turn = 0) {
  const moving = ease(share, 0, 0.12) * (1 - ease(share, 0.88, 1))
  bag.position.set(mix(from, to, share), moving * GLIDE_HEIGHT, LANE)
  bag.rotation.set(0, turn + moving * 0.22, moving * -0.05)
  bag.scale.setScalar(1)
}

function cameraAt(storyTime) {
  const next = Math.max(
    1,
    CAMERA.findIndex((key) => key.at >= storyTime),
  )
  const last = storyTime >= CAMERA.at(-1).at
  const [a, b] = last ? [CAMERA.at(-1), CAMERA.at(-1)] : [CAMERA[next - 1], CAMERA[next]]
  const share = last ? 1 : ease(storyTime, a.at, b.at)
  return {
    look: a.look.map((value, axis) => mix(value, b.look[axis], share)),
    distance: mix(a.distance, b.distance, share),
    side: mix(a.side, b.side, share),
    height: mix(a.height, b.height, share),
  }
}

export async function createStoryScene(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  const [createBag, pages] = await Promise.all([createBagFactory(), loadPages()])

  const scene = new Scene()
  const camera = new PerspectiveCamera(30, 1, 0.1, 60)
  const sky = new HemisphereLight('#ffffff', '#c9d2ea', 1.9)
  const fill = new AmbientLight('#8fa6e8', 0)
  const sun = new DirectionalLight('#fff3e0', 2.3)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 1024)
  sun.shadow.radius = 4
  sun.shadow.normalBias = 0.02
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 4, bottom: -4, near: 1, far: 20 })
  sun.position.set(0, 7, 6)
  sun.target.position.set(2.6, 0, 0)
  scene.add(sky, fill, sun, sun.target)

  const ground = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 })
  const lane = slab(6.2, 2.6, 0.34, 0.22, ground)
  lane.position.x = -1.6
  const middle = slab(3, 2.6, 0.34, 0.22, ground)
  middle.position.x = STATIONS.cart
  const end = slab(3, 2.6, 0.34, 0.22, ground)
  end.position.x = STATIONS.order
  const windows = {
    shop: browserWindow(pages.shop, STATIONS.shop),
    cart: browserWindow(pages.cart, STATIONS.cart),
    order: browserWindow(pages.order, STATIONS.order),
  }
  const addToCart = buttonBridge('Add to cart', 2.1)
  const placeOrder = buttonBridge('Place order', 6.3)
  scene.add(lane, middle, end, ...Object.values(windows), addToCart, placeOrder)

  const firstOrder = createBag('harbour')
  const emilsOrder = createBag('fjord')
  const testOrder = createBag('test')
  const queue = QUEUE.map((coffee) => createBag(coffee))
  scene.add(firstOrder, emilsOrder, testOrder, ...queue)

  const size = { width: 1, height: 1 }

  function resize(width, height, pixelRatio = Math.min(devicePixelRatio, MAX_PIXEL_RATIO)) {
    Object.assign(size, { width, height })
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // Text stands on the left of wide screens and above the scene on narrow ones.
    const wide = width > 900
    camera.setViewOffset(width, height, wide ? -width * 0.22 : 0, wide ? 0 : -height * 0.2, width, height)
  }

  function show(bag, size) {
    bag.visible = size > 0
    bag.scale.setScalar(Math.max(size, 0.001))
  }

  function moveOrders(stage, pointer) {
    glide(firstOrder, stage.firstOrder)
    glide(emilsOrder, stage.emil)
    emilsOrder.position.x += stage.emil.attempts * 0.06
    emilsOrder.rotation.z -= stage.emil.attempts * 0.06
    emilsOrder.rotation.y += stage.emil.greeting * (pointer.x * 0.9 - 0.5)
    glide(testOrder, stage.test)
    show(testOrder, stage.test.size)
    queue.forEach((bag, index) => {
      const place = stage.queue(index)
      glide(bag, place, Math.sin(index * 2.4) * 0.22)
      show(bag, place.size)
    })
  }

  function deploy({ deployment, buttonFall }) {
    windows.cart.rotation.y = deployment * Math.PI * 2
    windows.cart.userData.page.map = deployment < 0.5 ? pages.cart : pages.brokenCart
    placeOrder.visible = buttonFall < 1.4
    placeOrder.position.y = -5 * buttonFall * buttonFall
    placeOrder.rotation.set(buttonFall * 0.5, 0, buttonFall * -0.9)
  }

  function light(storyTime) {
    const night = nightAt(storyTime)
    sky.intensity = mix(1.9, 0.35, night)
    sun.intensity = mix(2.3, 0.15, night)
    fill.intensity = night * 0.7
    sun.position.x = mix(-2, 6, ease(storyTime, 0, 5))
  }

  function moveCamera(storyTime, pointer) {
    const { look, distance, side, height } = cameraAt(storyTime)
    const narrow = Math.max(1, 1.25 / camera.aspect)
    const far = distance * mix(1, narrow, 0.82)
    const yaw = side + pointer.x * 0.12
    const pitch = height - pointer.y * 0.05
    camera.position.set(
      look[0] + Math.sin(yaw) * Math.cos(pitch) * far,
      look[1] + Math.sin(pitch) * far,
      look[2] + Math.cos(yaw) * Math.cos(pitch) * far,
    )
    camera.lookAt(...look)
  }

  function render(storyTime, pointer) {
    const stage = stageAt(storyTime)
    moveOrders(stage, pointer)
    deploy(stage)
    light(storyTime)
    moveCamera(storyTime, pointer)
    renderer.render(scene, camera)
  }

  /** The notes of this moment with their position on the screen. */
  function notes(storyTime) {
    return NOTES.filter(({ from, to }) => storyTime >= from && storyTime <= to).map(({ id, place }) => {
      const position = new Vector3(...place).project(camera)
      return {
        id,
        x: ((position.x + 1) / 2) * size.width,
        y: ((1 - position.y) / 2) * size.height,
        inView: Math.abs(position.x) < 1.1,
      }
    })
  }

  return { render, notes, resize }
}
