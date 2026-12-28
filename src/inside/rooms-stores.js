import {
  ACCENT,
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
  code,
  ease,
  group,
  mix,
  parcel,
  room,
  text,
} from './draw.js'

const COLUMNS = [58, 256, 440]

function row(y, [monitor, trigger, state, color], options = {}) {
  return (
    box(36, y, 568, 56, {
      fill: options.fill ?? '#fff',
      stroke: options.stroke ?? LINE,
      radius: 8,
    }) +
    text(COLUMNS[0], y + 36, monitor, { size: 21, weight: 650 }) +
    text(COLUMNS[1], y + 36, trigger, { size: 20, fill: SOFT }) +
    text(COLUMNS[2], y + 36, state, { size: 20, weight: 700, fill: color })
  )
}

/** The database decides which run may start. */
export function runs(time) {
  const claimed = time > 0.34
  const refused = time > 0.66
  const attempt = Math.sin(Math.min(1, Math.max(0, (time - 0.52) / 0.14)) * Math.PI) * 26
  return room(
    'PostgreSQL',
    'Runs of all monitors',
    ['Monitor', 'Started by', 'State']
      .map((label, index) => text(COLUMNS[index], 130, label, { size: 20, fill: SOFT }))
      .join('') +
      row(144, ['Find a product', 'Schedule', 'Running', ACCENT]) +
      appear(
        time,
        0.1,
        row(
          210,
          ['Order coffee', 'Deployment', claimed ? 'Queued' : 'Waiting', claimed ? GREEN : SOFT],
          claimed ? { fill: TINTS[GREEN], stroke: GREEN } : {},
        ),
      ) +
      appear(
        time,
        0.42,
        group(
          row(
            276,
            ['Order coffee', 'By hand', 'Waiting', refused ? RED : SOFT],
            refused ? { stroke: RED } : {},
          ),
          { x: attempt },
        ),
      ) +
      appear(
        time,
        0.66,
        text(58, 362, 'The index refuses a second active run. It waits here.', {
          size: 20,
          fill: RED,
          weight: 600,
        }),
      ) +
      box(36, 386, 568, 184, { fill: INK }) +
      code(60, 422, '-- Created once, not for every run', { fill: '#aeb9cf' }) +
      code(60, 453, 'CREATE UNIQUE INDEX one_active_run', { fill: '#fff' }) +
      code(60, 484, 'ON workflow_runs (workflow_id)', { fill: '#fff' }) +
      code(60, 515, 'WHERE queued_at IS NOT NULL', { fill: '#7fe0a8' }) +
      code(60, 546, "AND status IN ('PENDING', 'RUNNING')", { fill: '#7fe0a8' }),
  )
}

/** Jobs wait in Redis until a runner has a free place. */
export function queue(time) {
  const move = ease(time, 0.2, 0.42)
  const taken = ease(time, 0.56, 0.76)
  const lane = (y, name, note) =>
    text(36, y - 14, name, { size: 21, weight: 700 }) +
    text(604, y - 14, note, { size: 20, fill: SOFT, anchor: 'end' }) +
    box(36, y, 568, 84, { fill: PALE, stroke: LINE })
  const waiting = (x, y) => box(x, y, 64, 56, { fill: '#c9d3ee', radius: 8 })
  const place = (x, label, busy) =>
    box(x, 442, 276, 126, {
      fill: busy ? '#fff' : PALE,
      stroke: busy ? ACCENT : LINE,
      line: 3,
      dash: busy ? undefined : '8 8',
    }) + text(x + 138, 548, label, { size: 20, fill: SOFT, anchor: 'middle' })
  const x = mix(mix(76, 550, move), 466, taken)
  const y = mix(192, 484, taken)
  return room(
    'Redis',
    'The waiting room',
    lane(150, 'Nordkaffee', 'one list each') +
      lane(288, 'Another organization', '') +
      waiting(520, 302) +
      waiting(446, 302) +
      text(36, 424, 'Places of one runner', { size: 21, weight: 700 }) +
      group(text(604, 424, '2 at a time by default', { size: 20, fill: SOFT, anchor: 'end' })) +
      place(36, '“Find a product”', true) +
      place(328, taken > 0.9 ? '“Order coffee”' : 'free', taken > 0.9) +
      group(box(142, 458, 64, 56, { fill: '#c9d3ee', radius: 8 })) +
      group(arrow(570, 246, 570, 430, { stroke: ACCENT, width: 4 }), {
        opacity: ease(time, 0.46, 0.54) * (1 - taken),
      }) +
      appear(time, 0.02, parcel(x, y, 'Job')),
  )
}
