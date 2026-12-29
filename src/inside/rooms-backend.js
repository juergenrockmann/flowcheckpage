import {
  ACCENT,
  AMBER,
  GREEN,
  INK,
  LINE,
  PALE,
  RED,
  SOFT,
  TINTS,
  appear,
  arrow,
  box,
  check,
  code,
  cross,
  ease,
  group,
  mix,
  path,
  pill,
  room,
  text,
} from './draw.js'

const USUAL_RUNS = [4.0, 4.3, 4.1, 3.9, 4.4]
const USUAL = 4.1

/** What the pipeline calls, and what the backend does with it. */
export function deployments(time) {
  const bars = USUAL_RUNS.map((seconds, index) => {
    const height = (seconds - 3) * 42 * ease(time, 0.2 + index * 0.03, 0.32 + index * 0.03)
    const isMedian = seconds === USUAL
    return (
      box(76 + index * 46, 282 - height, 34, height, {
        fill: isMedian ? ACCENT : '#b9c5ea',
        radius: 4,
      }) +
      text(93 + index * 46, 306, seconds.toFixed(1), {
        size: 20,
        anchor: 'middle',
        fill: isMedian ? ACCENT : SOFT,
        weight: isMedian ? 700 : 500,
      })
    )
  }).join('')
  const stations = [
    [138, 0.04],
    [350, 0.45],
    [432, 0.62],
  ]
    .map(
      ([y, start]) =>
        `<circle cx="46" cy="${y - 7}" r="8" fill="${time > start ? ACCENT : LINE}"/>`,
    )
    .join('')
  return room(
    'Backend',
    'Deployments',
    path('M46 131V425', { stroke: LINE }) +
      stations +
      appear(
        time,
        0.02,
        code(72, 138, 'POST …/deployments/pause') +
          text(72, 168, 'The monitors stop. Usual durations are noted:', { fill: SOFT, size: 20 }),
      ) +
      appear(
        time,
        0.16,
        bars +
          text(326, 246, 'last five good runs', { fill: SOFT, size: 20 }) +
          text(326, 280, 'Median 4.1 s', { size: 26, weight: 700, fill: ACCENT }),
      ) +
      appear(
        time,
        0.43,
        code(72, 350, '$ ./deploy.sh') +
          text(72, 380, 'Version 2.4.0 is live', { fill: SOFT, size: 20 }),
      ) +
      appear(time, 0.6, code(72, 432, 'POST …/deployments/resume')) +
      appear(
        time,
        0.76,
        box(36, 466, 568, 96, { fill: PALE }) +
          text(60, 505, 'New run: “Order coffee”', { weight: 700, size: 23 }) +
          text(60, 538, 'Trigger: deployment, not the schedule', { fill: SOFT, size: 20 }),
      ),
  )
}

const PREPARATION = [
  'Shared steps expanded',
  'Variables and secrets inserted',
  'Definition checked again',
  'Signed for this run only',
]

/** A stored journey becomes a job for the runner. */
export function job(time) {
  const inserted = ease(time, 0.32, 0.4)
  const line = (y, action, before, after) => {
    const end = 172 + before.length * 12.1
    return (
      text(60, y, action, { size: 20, fill: '#8f9cb8' }) +
      code(172, y, before, { fill: '#ffc56b' }) +
      group(
        arrow(end + 10, y - 7, end + 34, y - 7, { stroke: '#8f9cb8', head: 8 }) +
          code(end + 44, y, after, { fill: '#7fe0a8' }),
        { opacity: inserted },
      )
    )
  }
  const fixed = (y, action, value) =>
    text(60, y, action, { size: 20, fill: '#8f9cb8' }) + code(172, y, value, { fill: '#fff' })
  const steps = PREPARATION.map((label, index) => {
    const start = 0.16 + index * 0.17
    const y = 346 + index * 42
    return (
      `<circle cx="56" cy="${y - 7}" r="15" fill="${time > start ? TINTS[GREEN] : PALE}"/>` +
      group(check(47, y - 6), { opacity: ease(time, start, start + 0.06) }) +
      text(86, y, label, { size: 22, weight: 600, fill: time > start ? INK : '#8a93a5' })
    )
  }).join('')
  return room(
    'Backend',
    'From journey to job',
    box(36, 112, 568, 190, { fill: INK }) +
      line(150, 'Open', '{{var.SHOP}}', 'nordkaffee.example') +
      fixed(186, 'Click', 'Add to cart') +
      fixed(222, 'Click', 'Place order') +
      path('M60 242H580', { stroke: '#323b4c', width: 2 }) +
      line(276, 'With login', '{{secret.PASSWORD}}', '••••••••') +
      steps +
      appear(
        time,
        0.74,
        box(36, 504, 568, 66, { fill: PALE }) +
          code(60, 545, 'HMAC-SHA-256', { fill: ACCENT, weight: 700 }) +
          text(226, 545, 'run · monitor · project · organization', { size: 20, fill: SOFT }),
      ),
  )
}

const LISTENERS = [
  ['Queue', 'Next waiting run of this monitor', SOFT],
  ['Incident', '1 failure, threshold 1: open', RED],
  ['Notification', 'One message per incident', AMBER],
  ['Release', 'Judge version 2.4.0 again', ACCENT],
]

/** After the commit, several independent parts react to the same event. */
export function events(time) {
  const listeners = LISTENERS.map(([name, reaction, color], index) => {
    const y = 310 + index * 66
    const start = 0.42 + index * 0.1
    return appear(
      time,
      start,
      path(`M70 266V${y + 27}H112`, { stroke: LINE }) +
        box(112, y, 492, 54, { fill: '#fff', stroke: LINE }) +
        `<circle cx="138" cy="${y + 27}" r="7" fill="${color}"/>` +
        text(158, y + 34, name, { size: 21, weight: 700 }) +
        text(290, y + 34, reaction, { size: 19, fill: SOFT }),
    )
  }).join('')
  return room(
    'Backend',
    'What a result sets off',
    box(36, 112, 568, 100, { fill: PALE, stroke: LINE, dash: '7 7' }) +
      text(58, 144, 'One transaction', { size: 20, weight: 700, fill: SOFT }) +
      ['Lock run', 'Store steps', 'Commit']
        .map((label, index) =>
          appear(
            time,
            0.04 + index * 0.09,
            pill(58 + [0, 142, 312][index], 160, label, index === 2 ? GREEN : ACCENT),
          ),
        )
        .join('') +
      appear(
        time,
        0.32,
        box(36, 230, 340, 44, { fill: INK, radius: 22 }) +
          text(206, 259, 'Event: run completed', { fill: '#fff', weight: 650, anchor: 'middle' }),
      ) +
      listeners,
  )
}

const RULES = [
  ['A required journey failed unexpectedly?', 'Stop', RED],
  ['Anything still being checked?', 'Pending', SOFT],
  ['Expected, slower, unstable, not checked?', 'Review', AMBER],
  ['None of these', 'Go', GREEN],
]

/** Fixed rules, asked in this order. The first one that applies decides. */
export function decision(time) {
  const reached = time > 0.34
  const rules = RULES.map(([question, answer, color], index) => {
    const y = 112 + index * 66
    const hit = index === 0 && reached
    return group(
      box(36, y, 568, 56, { fill: hit ? TINTS[RED] : '#fff', stroke: hit ? RED : LINE }) +
        text(58, y + 36, question, { size: 22, weight: 600 }) +
        text(580, y + 36, answer, { size: 22, weight: 700, fill: color, anchor: 'end' }),
      {
        opacity:
          ease(time, index * 0.06, index * 0.06 + 0.08) *
          (index > 0 ? mix(1, 0.42, ease(time, 0.34, 0.42)) : 1),
      },
    )
  }).join('')
  return room(
    'Backend',
    'Release decision: go or stop?',
    rules +
      text(36, 408, 'Slower means more than 20 % and more than 200 ms.', { size: 20, fill: SOFT }) +
      box(36, 432, 568, 136, { fill: INK }) +
      appear(time, 0.46, code(60, 470, 'FlowCheck: PENDING', { fill: '#aeb9cf' })) +
      appear(time, 0.6, code(60, 504, 'FlowCheck: STOP', { fill: '#ff9aa3', weight: 700 })) +
      appear(time, 0.76, code(60, 542, '$ ./rollback.sh 2.3.0', { fill: '#fff' })),
  )
}

/** How a person reaches the backend. */
export function session(time) {
  const stop = (y, name, detail, start, fill = '#fff') =>
    appear(
      time,
      start,
      box(36, y, 568, 78, { fill, stroke: LINE }) +
        text(60, y + 34, name, { size: 23, weight: 700 }) +
        text(60, y + 62, detail, { size: 20, fill: SOFT }),
    )
  const hop = (y, label, start, color) =>
    appear(
      time,
      start,
      arrow(70, y, 70, y + 38, { stroke: color, width: 4 }) +
        text(92, y + 27, label, { size: 20, weight: 650, fill: color }),
    )
  return room(
    'Frontend',
    'Signed in without a token',
    stop(108, 'Your browser', 'Holds a sealed cookie that scripts cannot read', 0.02, PALE) +
      hop(188, 'Cookie', 0.16, ACCENT) +
      stop(232, 'Frontend server', 'Looks up the access token in Redis', 0.26) +
      hop(312, 'Access token', 0.42, ACCENT) +
      stop(356, 'Backend', 'Checks signature, issuer, audience and expiry', 0.52) +
      hop(436, 'Then: which role in this project?', 0.66, ACCENT) +
      appear(
        time,
        0.78,
        box(36, 480, 568, 88, { fill: TINTS[GREEN] }) +
          check(60, 510) +
          text(92, 518, 'Editor in “Nordkaffee”: allowed', { size: 21, weight: 650 }) +
          cross(62, 547) +
          text(92, 554, 'Any other project: refused', { size: 21, weight: 650 }),
      ),
  )
}
