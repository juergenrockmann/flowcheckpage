import {
  AmbientLight,
  DirectionalLight,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { createBagFactory } from './bag.js'
import { createBeans } from './beans.js'
import { stageAt } from './choreography.js'
import { createMonitor, loadPages } from './monitor.js'
import { createShopButton } from './shop-button.js'
import { createStudioLight } from './studio.js'
import { createFloor, createTableFactory, FLOOR } from './table.js'
import { ease, mix, nightAt } from './timeline.js'

const MAX_PIXEL_RATIO = 1.75
const LANE = 0.75
const STATIONS = { shop: 0, cart: 4.2, order: 8.4 }
const DAY = { studio: 0.62, sun: 2.1 }
const NIGHT = { studio: 0.08, sun: 0.12, ambient: 0.5 }
/** The button lies on the floor, which is not as far down as it is thick. */
const BUTTON_ON_FLOOR = -FLOOR - 0.2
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
  renderer.toneMapping = NeutralToneMapping
  const [createBag, createTable, pages] = await Promise.all([
    createBagFactory(),
    createTableFactory(),
    loadPages(),
  ])

  const scene = new Scene()
  scene.environment = createStudioLight(renderer)
  const camera = new PerspectiveCamera(30, 1, 0.8, 60)
  const nightLight = new AmbientLight('#8fa6e8', 0)
  const sun = new DirectionalLight('#fff6ea', DAY.sun)
  sun.castShadow = true
  sun.shadow.mapSize.set(4096, 2048)
  sun.shadow.radius = 6
  sun.shadow.normalBias = 0.012
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 4.5, bottom: -4.5, near: 1, far: 22 })
  sun.target.position.set(2.6, 0, 0)
  scene.add(nightLight, sun, sun.target)

  const monitors = {
    shop: createMonitor(pages.shop, STATIONS.shop),
    cart: createMonitor(pages.cart, STATIONS.cart),
    order: createMonitor(pages.order, STATIONS.order),
  }
  const addToCart = createShopButton('Add to cart', 2.1, LANE)
  const placeOrder = createShopButton('Place order', 6.3, LANE)
  scene.add(
    createFloor(),
    createTable(6.2, -1.6),
    createTable(3, STATIONS.cart),
    createTable(3, STATIONS.order),
    ...Object.values(monitors),
    addToCart,
    placeOrder,
    createBeans(),
  )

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
    monitors.cart.rotation.y = deployment * Math.PI * 2
    monitors.cart.userData.show(deployment < 0.5 ? pages.cart : pages.brokenCart)
    // The button drops to the floor and stays there, a little askew.
    const depth = Math.min(5 * buttonFall * buttonFall, BUTTON_ON_FLOOR)
    const tilt = depth / BUTTON_ON_FLOOR
    placeOrder.position.y = -depth
    placeOrder.rotation.set(
      Math.sin(tilt * Math.PI) * 0.35,
      tilt * 0.3,
      Math.sin(tilt * Math.PI) * -0.6 - tilt * 0.05,
    )
  }

  function light(storyTime) {
    const night = nightAt(storyTime)
    scene.environmentIntensity = mix(DAY.studio, NIGHT.studio, night)
    sun.intensity = mix(DAY.sun, NIGHT.sun, night)
    nightLight.intensity = night * NIGHT.ambient
    sun.position.set(mix(-3.5, 6, ease(storyTime, 0, 5)), 7, 6)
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
