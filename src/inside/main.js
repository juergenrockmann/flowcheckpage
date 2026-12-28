import { clamp, ROOM } from './draw.js'
import { lensBetween } from './lens.js'
import { drawMap, drawStation, WORLD } from './map.js'

const PLAY_MS = { default: 5200, search: 6500, session: 4500 }
const SIDE_BY_SIDE = matchMedia('(min-width: 901px)')
const CALM = matchMedia('(prefers-reduced-motion: reduce)')
/** Height of the window at which a text counts as being read. Narrow windows have the map above it. */
const READING_LINE = { wide: 0.5, narrow: 0.66 }

const root = document.documentElement
const map = document.querySelector('.map')
const lens = document.querySelector('.lens')
const beats = [...document.querySelectorAll('.beat')]

/** The inside of a station. It plays once when it comes into view and then shows its result. */
function createDetail(beat) {
  const id = beat.id
  const figure = beat.querySelector('.detail')
  const image = figure.querySelector('img')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', `0 0 ${ROOM.width} ${ROOM.height}`)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', image.alt)
  image.replaceWith(svg)

  const replay = document.createElement('button')
  replay.type = 'button'
  replay.className = 'replay'
  replay.textContent = 'Play again'
  figure.append(replay)

  let variant = 'gone'
  let request = 0
  const draw = (time) => (svg.innerHTML = drawStation(id, time, variant))

  function play() {
    cancelAnimationFrame(request)
    if (CALM.matches) return draw(1)
    const startedAt = performance.now()
    const step = (now) => {
      const time = clamp((now - startedAt) / (PLAY_MS[id] ?? PLAY_MS.default))
      draw(time)
      replay.classList.toggle('ready', time === 1)
      if (time < 1) request = requestAnimationFrame(step)
    }
    request = requestAnimationFrame(step)
  }

  const variants = [...beat.querySelectorAll('[data-variant]')]
  variants.forEach((button) =>
    button.addEventListener('click', () => {
      variant = button.dataset.variant
      variants.forEach((other) => other.setAttribute('aria-pressed', String(other === button)))
      play()
    }),
  )
  replay.addEventListener('click', play)
  draw(CALM.matches ? 1 : 0)
  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      play()
    },
    { threshold: 0.45 },
  ).observe(svg)
  return svg
}

function start() {
  map.setAttribute('viewBox', `${WORLD.x} ${WORLD.y} ${WORLD.width} ${WORLD.height}`)
  map.innerHTML = drawMap()
  const stations = [...map.querySelectorAll('.station')]
  const ways = [...map.querySelectorAll('.way')]
  const order = stations.map((station) => station.dataset.station)
  const details = new Map(
    beats.filter(({ id }) => order.includes(id)).map((beat) => [beat, createDetail(beat)]),
  )
  let current
  let scheduled = false

  function beatBeingRead() {
    const line = innerHeight * (SIDE_BY_SIDE.matches ? READING_LINE.wide : READING_LINE.narrow)
    return beats.findLast((beat) => beat.getBoundingClientRect().top <= line)
  }

  function mark(beat) {
    current = beat
    const position = order.indexOf(beat?.id)
    const isLast = beat === beats.at(-1)
    stations.forEach((station, index) => {
      if (index === position) station.setAttribute('aria-current', 'step')
      else station.removeAttribute('aria-current')
    })
    ways.forEach((way) => {
      const index = order.indexOf(way.dataset.way)
      way.classList.toggle('on', index === position)
      way.classList.toggle('past', index < position)
    })
    map.classList.toggle('separated', isLast)
    root.style.setProperty('--ground', beat?.dataset.ground ?? '')
  }

  function showLens() {
    const detail = details.get(current)
    const visible = detail && SIDE_BY_SIDE.matches
    lens.classList.toggle('on', Boolean(visible))
    if (visible) lens.firstElementChild.setAttribute('d', lensBetween(current.id, map, detail))
  }

  function update() {
    scheduled = false
    const beat = beatBeingRead()
    if (beat !== current) mark(beat)
    showLens()
  }

  function schedule() {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(update)
  }

  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  update()
}

root.classList.add('scripted')
start()
