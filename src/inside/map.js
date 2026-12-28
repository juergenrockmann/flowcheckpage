import { ACCENT, INK, LINE, RED, SOFT, ROOM, box, cross, group, path, text } from './draw.js'
import { deployments, events, job, session, decision } from './rooms-backend.js'
import { delivery, evidence, guard, search } from './rooms-runner.js'
import { queue, runs } from './rooms-stores.js'

/** The whole architecture in layers: callers, backend, stores, runner, shop. It stays in view while one reads. */
export const WORLD = { x: -34, y: -10, width: 828, height: 736 }

const GAP = 20
const CARD = { width: 167, height: 84 }
/** Left edges and middles of the four columns. */
const [A, B, C, D] = [0, 1, 2, 3].map((column) => 16 + column * (CARD.width + GAP))
const [a, b, c, d] = [A, B, C, D].map((left) => left + CARD.width / 2)
/** Upper edges of the layers. The cards of a program lie below its name. */
const CALLERS = 0
const BACKEND = 122
const STORES = 318
const RUNNER = 454
const GROUND = 642
const FLAT = 72
const PROGRAM = { x: 0, width: 760, height: 136 }
const INSIDE = 38
const [LEFT, RIGHT] = [-20, 780]

const ICONS = {
  deployments: 'M12 16V4M7 9l5-5 5 5M4 15v5h16v-5',
  decision: 'M12 2.5l9.5 9.5-9.5 9.5L2.5 12zM8.5 12l2.5 2.5 4.5-4.5',
  events: 'M3 12h18M8 12c5 0 3-7 8-7h5M8 12c5 0 3 7 8 7h5',
  job: 'M6 3h8l5 5v13H6zM9 14l2.5 2.5 4.5-4.5',
  guard: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 8v5M12 16v.1',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M15.5 15.500L21 21',
  evidence: 'M3 7h5l2-3h4l2 3h5v13H3zM12 9.500a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7',
  delivery: 'M21 3L3 10l7 4 4 7zM21 3L10 14',
  session: 'M3 4h18v16H3zM3 9h18M6 6.500v.1M9 6.500v.1',
  pipeline: 'M5 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6M19 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6M8 12h8',
  messages: 'M3 5h18v14H3zM3 6l9 7 9-7',
  shop: 'M5 8h14l1 13H4zM9 11V6a3 3 0 0 1 6 0v5',
  recorder: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6',
}

/** Stations in the order of the visit. `name` stands on the map, `draw` shows the inside. */
export const STATIONS = {
  deployments: { name: 'Deployments', x: B, y: BACKEND + INSIDE, draw: deployments },
  runs: { name: 'PostgreSQL', note: 'runs, results, settings', x: B, y: STORES, draw: runs },
  job: { name: 'Job', x: A, y: BACKEND + INSIDE, draw: job },
  queue: { name: 'Redis', note: 'queue, sessions', x: A, y: STORES, draw: queue },
  guard: { name: 'Address', x: A, y: RUNNER + INSIDE, draw: guard },
  search: { name: 'Check', x: B, y: RUNNER + INSIDE, draw: search },
  evidence: { name: 'Evidence', x: C, y: RUNNER + INSIDE, draw: evidence },
  delivery: { name: 'Delivery', x: D, y: RUNNER + INSIDE, draw: delivery },
  events: { name: 'Reactions', x: D, y: BACKEND + INSIDE, draw: events },
  decision: { name: 'Go or stop', x: C, y: BACKEND + INSIDE, draw: decision },
  session: { name: 'Frontend', note: 'Nuxt, Vue', x: A, y: CALLERS, draw: session },
}
const WIDE = 2 * CARD.width + GAP

const BACKEND_END = BACKEND + PROGRAM.height
const RUNNER_END = RUNNER + PROGRAM.height
const STORES_END = STORES + CARD.height

/** Connections between the programs, as corners. */
const LINES = {
  frontendBackend: [
    [a, FLAT],
    [a, BACKEND],
  ],
  frontendRedis: [
    [A, 36],
    [LEFT, 36],
    [LEFT, STORES + 42],
    [A, STORES + 42],
  ],
  pipelineBackend: [
    [b, FLAT],
    [b, BACKEND],
  ],
  backendPipeline: [
    [c, BACKEND],
    [c, FLAT],
  ],
  backendMessages: [
    [d, BACKEND],
    [d, FLAT],
  ],
  backendDatabase: [
    [b, BACKEND_END],
    [b, STORES],
  ],
  backendRedis: [
    [a, BACKEND_END],
    [a, STORES],
  ],
  backendRecorder: [
    [760, 210],
    [RIGHT, 210],
    [RIGHT, GROUND + 36],
    [D + CARD.width, GROUND + 36],
  ],
  redisRunner: [
    [a, STORES_END],
    [a, RUNNER],
  ],
  runnerBackend: [
    [d, RUNNER],
    [d, BACKEND_END],
  ],
  runnerShop: [
    [b, RUNNER_END],
    [b, GROUND],
  ],
  recorderShop: [
    [D, GROUND + 36],
    [A + 500, GROUND + 36],
  ],
}

/** Short way between two neighbouring cards of a program. */
const aside = (from, to, top) =>
  from < to
    ? [
        [from + CARD.width, top + INSIDE + 42],
        [to, top + INSIDE + 42],
      ]
    : [
        [from, top + INSIDE + 42],
        [to + CARD.width, top + INSIDE + 42],
      ]

/** How a station is reached and what it talks to. */
const WAYS = {
  deployments: [
    [
      [b, FLAT],
      [b, BACKEND + INSIDE],
    ],
  ],
  runs: [
    [
      [b, BACKEND_END - 14],
      [b, STORES],
    ],
  ],
  job: [
    [
      [b - 50, STORES],
      [b - 50, 288],
      [a + 46, 288],
      [a + 46, BACKEND_END - 14],
    ],
  ],
  queue: [
    [
      [a, BACKEND_END - 14],
      [a, STORES],
    ],
  ],
  guard: [
    [
      [a, STORES_END],
      [a, RUNNER + INSIDE],
    ],
  ],
  search: [aside(A, B, RUNNER), LINES.runnerShop],
  evidence: [aside(B, C, RUNNER)],
  delivery: [
    aside(C, D, RUNNER),
    [
      [d, RUNNER + INSIDE],
      [d, BACKEND_END],
    ],
  ],
  events: [
    [
      [d, BACKEND_END],
      [d, BACKEND_END - 14],
    ],
    [
      [d, BACKEND + INSIDE],
      [d, FLAT],
    ],
  ],
  decision: [
    aside(D, C, BACKEND),
    [
      [c, BACKEND + INSIDE],
      [c, FLAT],
    ],
  ],
  session: [LINES.frontendBackend, LINES.frontendRedis],
}

const HEAD = 11
const BEND = 14

/** Way with round corners. An arrow needs its last piece shorter, so the line does not show beside the tip. */
function wayThrough(corners, shorten = 0) {
  const towards = ([x, y], [otherX, otherY], length) => {
    const share = length / Math.hypot(otherX - x, otherY - y)
    return [x + (otherX - x) * share, y + (otherY - y) * share]
  }
  const end = towards(corners.at(-1), corners.at(-2), shorten)
  const bends = corners
    .slice(1, -1)
    .map(
      (corner, index) =>
        `L${towards(corner, corners[index], BEND)}Q${corner} ${towards(corner, corners[index + 2], BEND)}`,
    )
  return `M${corners[0]}${bends.join('')}L${end}`
}

function arrowHead(corners) {
  const [x, y] = corners.at(-1)
  const [fromX, fromY] = corners.at(-2)
  const angle = (Math.atan2(y - fromY, x - fromX) * 180) / Math.PI
  return `<path d="M0 0L${-HEAD} -7V7Z" transform="translate(${x} ${y}) rotate(${angle})" fill="${ACCENT}"/>`
}

const icon = (id, x, y, color = INK) =>
  `<path class="icon" d="${ICONS[id]}" transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`

const note = (x, y, value, options) =>
  `<g class="note">${text(x, y, value, { size: 14, fill: SOFT, ...options })}</g>`

/** Symbol, name and note side by side in the middle of a flat card. */
function label(id, name, remark, x, width) {
  const left = x + (width - Math.max(name.length * 11.6, remark.length * 7) - 34) / 2
  return (
    icon(id, left, 24) +
    `<g class="named">${text(left + 34, 34, name, { size: 20, weight: 650 })}</g>` +
    note(left + 34, 54, remark)
  )
}

/** What belongs to the customer has a dashed border, what belongs to FlowCheck is a solid card. */
function flat(id, name, remark, x, y, width, own) {
  const look = own
    ? { radius: 14 }
    : { radius: 14, fill: 'none', stroke: '#76829a', line: 1.6, dash: '6 5' }
  return `<g class="${own ? 'solid' : ''}" transform="translate(0 ${y})">${box(x, 0, width, FLAT, look)}${label(id, name, remark, x, width)}</g>`
}

const program = (name, remark, y) =>
  box(PROGRAM.x, y, PROGRAM.width, PROGRAM.height, {
    fill: '#ffffff80',
    stroke: '#fff',
    line: 1.6,
    radius: 20,
  }) +
  text(18, y + 26, name, { size: 20, weight: 700 }) +
  note(122, y + 26, remark)

function store({ name, note: remark, x, y }, width) {
  const [half, top] = [width / 2, 12]
  const end = y + CARD.height
  return (
    `<path class="shape" d="M${x} ${y + top}a${half} ${top} 0 0 1 ${width} 0V${end - top}a${half} ${top} 0 0 1 ${-width} 0z" fill="${INK}"/>` +
    `<ellipse cx="${x + half}" cy="${y + top}" rx="${half}" ry="${top}" fill="#ffffff2e"/>` +
    `<g class="named">${text(x + half, y + 48, name, { size: 20, weight: 650, anchor: 'middle', fill: '#fff' })}</g>` +
    note(x + half, y + 67, remark, { anchor: 'middle', fill: '#dfe5f3' })
  )
}

const card = (id, { name, x, y }) =>
  `<rect class="shape" x="${x}" y="${y}" width="${CARD.width}" height="${CARD.height}" rx="12" fill="#fff"/>` +
  icon(id, x + CARD.width / 2 - 12, y + 15) +
  text(x + CARD.width / 2, y + 65, name, { size: 20, weight: 650, anchor: 'middle' })

const front = ({ name, note: remark, x, y }) =>
  `<rect class="shape" x="${x}" y="${y}" width="${CARD.width}" height="${FLAT}" rx="14" fill="#fff"/>` +
  label('session', name, remark, x, CARD.width)

const LOOKS = {
  runs: (id, station) => store(station, WIDE),
  queue: (id, station) => store(station, CARD.width),
  session: (id, station) => front(station),
}

/** A station is a link to its text, so the map is also the navigation of the page. */
const station = ([id, content]) =>
  `<a class="station solid" href="#${id}" data-station="${id}" aria-label="${content.name}">${(LOOKS[id] ?? card)(id, content)}</a>`

/** Connections that deliberately do not exist. */
function missingLines() {
  const blocked = (corners, x, y) =>
    path(wayThrough(corners), { stroke: RED, width: 3, dash: '7 7' }) +
    `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${RED}" stroke-width="2.5"/>` +
    group(cross(-7, 0.5), { x, y, scale: 0.8 })
  const middle = PROGRAM.width / 2
  const between = (RUNNER_END + GROUND) / 2
  return (
    blocked(
      [
        [middle, RUNNER],
        [middle, STORES_END],
      ],
      middle,
      (RUNNER + STORES_END) / 2,
    ) +
    blocked(
      [
        [d, GROUND],
        [d, between],
        [LEFT, between],
        [LEFT, STORES + 62],
        [A, STORES + 62],
      ],
      middle,
      between,
    )
  )
}

const way = ([id, lines]) =>
  `<g class="way" data-way="${id}">${lines.map((corners) => path(wayThrough(corners, HEAD - 2), { stroke: ACCENT, width: 4 }) + arrowHead(corners)).join('')}</g>`

export const drawMap = () =>
  program('Backend', 'Java, Spring Boot', BACKEND) +
  program('Runner', 'Node.js, Playwright, Chromium', RUNNER) +
  Object.values(LINES)
    .map((corners) => path(wayThrough(corners), { stroke: '#8d99b3', width: 2 }))
    .join('') +
  flat('pipeline', 'Your pipeline', 'deploys and rolls back', B, CALLERS, WIDE) +
  flat('messages', 'Messages', 'email, chat', D, CALLERS, CARD.width) +
  flat('shop', 'Your shop', 'the monitored website', A, GROUND, 500) +
  flat('recorder', 'Recorder', 'Playwright', D, GROUND, CARD.width, true) +
  Object.entries(STATIONS).map(station).join('') +
  Object.entries(WAYS).map(way).join('') +
  `<g class="missing">${missingLines()}</g>`

/** Inside of a station at a moment between 0 and 1. */
export const drawStation = (id, time, variant) =>
  box(0.5, 0.5, ROOM.width - 1, ROOM.height - 1, { radius: 24, stroke: LINE, line: 1 }) +
  STATIONS[id].draw(time, variant)
