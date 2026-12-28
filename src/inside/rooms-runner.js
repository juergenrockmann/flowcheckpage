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
  clamp,
  code,
  cross,
  ease,
  group,
  mix,
  parcel,
  path,
  pill,
  room,
  text,
} from './draw.js'

const GATES = [
  'Only http and https',
  'No password in the address',
  'Name resolves',
  'Every address is public',
]

/** Before the browser opens an address, the runner checks where it leads. */
export function guard(time) {
  const gates = GATES.map((label, index) => {
    const y = 214 + index * 46
    const start = 0.12 + index * 0.1
    return (
      text(36, y, label, { size: 21, weight: 600 }) +
      group(check(388, y - 6), { opacity: ease(time, start, start + 0.05) }) +
      group(index < 3 ? check(538, y - 6) : cross(540, y - 7), {
        opacity: ease(time, start + 0.04, start + 0.09),
      })
    )
  }).join('')
  return room(
    'Runner',
    'Where does this lead?',
    box(326, 112, 134, 266, { fill: TINTS[GREEN] }) +
      box(474, 112, 134, 266, { fill: TINTS[RED] }) +
      text(393, 146, 'Shop', { size: 21, weight: 700, anchor: 'middle' }) +
      text(541, 146, 'Intranet', { size: 21, weight: 700, anchor: 'middle' }) +
      code(393, 174, '203.0.113.8', { size: 17, anchor: 'middle', fill: SOFT }) +
      code(541, 174, '10.0.0.5', { size: 17, anchor: 'middle', fill: SOFT }) +
      gates +
      appear(
        time,
        0.6,
        box(36, 402, 568, 166, { fill: '#fff', stroke: ACCENT, line: 3 }) +
          path('M36 440H604', { stroke: ACCENT, width: 3 }) +
          [58, 80, 102].map((x) => `<circle cx="${x}" cy="421" r="6" fill="${ACCENT}"/>`).join('') +
          code(126, 428, 'nordkaffee.example', { fill: SOFT }),
      ) +
      appear(
        time,
        0.7,
        text(60, 482, 'A new Chromium for every attempt', { size: 23, weight: 700 }) +
          text(60, 516, 'No cookies and no cart from earlier runs', { size: 20, fill: SOFT }) +
          text(60, 546, 'It does not receive the keys of the runner', { size: 20, fill: SOFT }),
      ),
  )
}

const SECONDS = 5
const SEARCH = {
  there: { end: 0.1, result: 'Clicked at the first look', color: GREEN },
  renamed: { end: 2, result: 'Clicked after 2.0 s, marked “Element changed”', color: GREEN },
  gone: { end: 5, result: 'Failed after 5.0 s: time limit exceeded', color: RED },
}
const AXIS = { left: 60, right: 580 }
const axisAt = (seconds) => mix(AXIS.left, AXIS.right, seconds / SECONDS)

/** The heart of a run: does the element of the step exist? */
export function search(time, variant = 'gone') {
  const { end, result, color } = SEARCH[variant]
  const now = Math.min(end, clamp((time - 0.14) / 0.66) * SECONDS)
  const done = time > 0.14 && now >= end
  const lane = (y, label, feature, matches) => {
    let ticks = ''
    for (let second = 0; second <= now + 0.001; second += 0.1) {
      ticks += `<path d="M${axisAt(second).toFixed(1)} ${y + 16}v18" stroke="${matches ? GREEN : '#c4899a'}" stroke-width="5"/>`
    }
    return (
      text(36, y, label, { size: 20, weight: 700 }) +
      code(200, y, feature, { size: 18, fill: SOFT }) +
      box(AXIS.left - 8, y + 12, AXIS.right - AXIS.left + 16, 26, { fill: PALE, radius: 6 }) +
      (time > 0.14 ? ticks : '')
    )
  }
  const button =
    variant === 'gone'
      ? box(404, 208, 176, 48, { fill: 'none', stroke: RED, line: 3, dash: '8 8', radius: 8 })
      : box(404, 208, 176, 48, { fill: ACCENT, radius: 8 }) +
        text(492, 239, 'Place order', { fill: '#fff', weight: 650, anchor: 'middle' })
  return room(
    'Runner',
    'Looking for “Place order”',
    box(36, 108, 568, 166, { fill: '#fff', stroke: LINE, line: 3 }) +
      text(60, 148, 'Your cart', { size: 26, weight: 700 }) +
      box(60, 168, 62, 80, { fill: '#17486b', radius: 6 }) +
      box(70, 194, 42, 34, { fill: '#c9dfe9', radius: 2 }) +
      text(140, 200, 'Fjord Espresso', { weight: 600 }) +
      text(140, 230, '€14.50', { fill: SOFT }) +
      button +
      group(path('M396 200h192v64h-192z', { stroke: GREEN, width: 4 }), {
        opacity: done && variant !== 'gone' ? 1 : 0,
      }) +
      lane(314, 'Selector', '[data-testid="checkout"]', variant === 'there') +
      (variant === 'there'
        ? ''
        : lane(388, 'Other features', 'role=button “Place order”', variant === 'renamed')) +
      [0, 1, 2, 3, 4, 5]
        .map((second) =>
          text(axisAt(second), 456, `${second} s`, { size: 20, fill: SOFT, anchor: 'middle' }),
        )
        .join('') +
      group(path(`M${axisAt(now).toFixed(1)} 322V432`, { stroke: INK, width: 3 }), {
        opacity: ease(time, 0.1, 0.14),
      }) +
      text(
        36,
        494,
        variant === 'there'
          ? 'The first match counts. Nothing else is asked.'
          : 'Other features count only after two seconds of agreement.',
        { size: 20, fill: SOFT },
      ) +
      (done
        ? box(36, 514, 568, 58, { fill: TINTS[color] }) +
          (color === RED ? cross(60, 544) : check(58, 544)) +
          text(92, 551, result, { size: 21, weight: 700, fill: color })
        : ''),
  )
}

const BLOCKS = [
  ['Open', 0.9, true],
  ['', 0.6, false],
  ['Cart', 0.5, true],
  ['', 0.5, false],
  ['Place order', 5, true],
  ['', 0.8, false],
]

/** Pictures are taken between the steps and are not part of the measured time. */
export function evidence(time) {
  const total = BLOCKS.reduce((sum, [, seconds]) => sum + seconds, 0)
  let left = 36
  let measured = 0
  const reveal = 36 + 568 * ease(time, 0.04, 0.5)
  const blocks = BLOCKS.map(([label, seconds, counts]) => {
    const width = (seconds / total) * 568
    const visible = clamp(reveal - left, 0, width)
    if (counts) measured += (visible / width) * seconds
    const drawn =
      visible <= 0
        ? ''
        : counts
          ? box(left, 158, Math.max(0, visible - 3), 62, {
              fill: label === 'Place order' ? RED : ACCENT,
              radius: 5,
            }) + (visible > 100 ? text(left + 14, 197, label, { fill: '#fff', weight: 650 }) : '')
          : box(left, 158, Math.max(0, visible - 3), 62, {
              fill: 'none',
              stroke: '#97a2b8',
              dash: '5 5',
              radius: 5,
            })
    left += width
    return drawn
  }).join('')
  return room(
    'Runner',
    'Evidence, outside the clock',
    text(36, 138, 'One attempt, from the first step to the last picture', {
      size: 20,
      fill: SOFT,
    }) +
      blocks +
      box(36, 240, 24, 24, { fill: ACCENT, radius: 4 }) +
      text(70, 260, 'Steps', { size: 20, weight: 600 }) +
      box(152, 240, 24, 24, { fill: 'none', stroke: '#97a2b8', dash: '5 5', radius: 4 }) +
      text(186, 260, 'Pictures', { size: 20, weight: 600 }) +
      text(604, 262, `Measured: ${measured.toFixed(1)} s`, {
        size: 24,
        weight: 700,
        anchor: 'end',
      }) +
      appear(
        time,
        0.54,
        text(36, 316, 'Before a picture, the page has to settle', { size: 23, weight: 700 }) +
          ['Images', 'Fonts', 'No requests', '250 ms still']
            .map((label, index) => pill(36 + [0, 112, 204, 370][index], 332, label, GREEN))
            .join(''),
      ) +
      appear(
        time,
        0.7,
        box(36, 394, 568, 174, { fill: PALE }) +
          text(60, 438, 'What the failed step keeps', { size: 23, weight: 700 }) +
          text(60, 476, 'Picture of the whole page', { size: 21 }) +
          text(60, 510, 'Script errors and failed requests of the page', { size: 21 }) +
          text(60, 544, 'Reason, with entered values hidden', { size: 21 }),
      ),
  )
}

const TRIES = [
  [0.36, false],
  [0.46, false],
  [0.62, true],
]

/** The result is saved before it is sent, so a restart of the backend does not lose it. */
export function delivery(time) {
  const sent = time > 0.66
  const beats = [0, 1, 2, 3]
    .map(
      (index) =>
        `<circle cx="${232 + index * 112}" cy="150" r="9" fill="${time > index * 0.05 ? GREEN : LINE}"/>` +
        text(232 + index * 112, 188, `${index * 15} s`, { size: 20, fill: SOFT, anchor: 'middle' }),
    )
    .join('')
  const tries = TRIES.map(([start, works], index) => {
    const y = 276 + index * 34
    return appear(
      time,
      start,
      arrow(288, y, works ? 388 : 346, y, { stroke: works ? GREEN : RED, width: 4 }) +
        (works ? '' : cross(362, y)),
    )
  }).join('')
  const station = (x, name, state, color) =>
    box(x, 222, 214, 158, { fill: '#fff', stroke: color, line: 3 }) +
    text(x + 107, 258, name, { size: 22, weight: 700, anchor: 'middle' }) +
    text(x + 107, 360, state, {
      size: 20,
      weight: 600,
      anchor: 'middle',
      fill: color === LINE ? SOFT : color,
    })
  return room(
    'Runner',
    'Save first, then send',
    text(36, 157, 'Sign of life', { size: 21, weight: 700 }) +
      path('M232 150H568', { stroke: LINE }) +
      beats +
      station(36, 'Saved result', sent ? 'removed' : 'kept', sent ? LINE : ACCENT) +
      station(
        394,
        'Backend',
        time < 0.56 ? 'restarting' : sent ? 'stored' : 'back again',
        time < 0.56 ? RED : GREEN,
      ) +
      tries +
      group(parcel(mix(143, 501, ease(time, 0.62, 0.72)), 304, 'Result'), {
        opacity: ease(time, 0.22, 0.3),
      }) +
      text(36, 420, 'Five attempts with growing pauses, then again every 5 s', {
        size: 20,
        fill: SOFT,
      }) +
      appear(
        time,
        0.78,
        box(36, 444, 568, 124, { fill: TINTS[AMBER] }) +
          text(60, 480, 'If the runner itself disappears', { size: 23, weight: 700 }) +
          text(60, 514, 'After one minute of silence, the run is closed as lost.', { size: 20 }) +
          text(60, 544, 'A scheduled run is then repeated once.', { size: 20 }),
      ),
  )
}
