/** Small helpers that return SVG as text, so the same drawing works in the page and in the stills. */
export const INK = '#161b24'
export const SOFT = '#3c4656'
export const ACCENT = '#3f5fd6'
export const GREEN = '#1f8a50'
export const RED = '#c23341'
export const AMBER = '#9a6200'
export const LINE = '#d5dbea'
export const PALE = '#eef2fc'
export const TINTS = {
  [ACCENT]: '#e4eafc',
  [GREEN]: '#dcf1e5',
  [RED]: '#fae0e2',
  [AMBER]: '#fbeac4',
}

const SANS = `'Avenir Next', 'Segoe UI Variable Text', 'Segoe UI', system-ui, sans-serif`
const MONO = `ui-monospace, 'SF Mono', Menlo, Consolas, monospace`

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
export const mix = (from, to, share) => from + (to - from) * share
/** Share of the way from start to end, with a soft beginning and end. */
export const ease = (value, start = 0, end = 1) => {
  const share = clamp((value - start) / (end - start))
  return share * share * (3 - 2 * share)
}

const escape = (value) =>
  String(value).replace(/[&<>]/g, (sign) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[sign])

export function text(x, y, value, options = {}) {
  const { size = 21, weight = 500, fill = INK, mono = false, anchor = 'start' } = options
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" font-family="${mono ? MONO : SANS}" xml:space="preserve">${escape(value)}</text>`
}

export const code = (x, y, value, options = {}) =>
  text(x, y, value, { size: 20, mono: true, ...options })

export function box(x, y, width, height, options = {}) {
  const { fill = '#fff', stroke = 'none', radius = 12, line = 2, dash } = options
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${line}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

export function path(d, options = {}) {
  const { stroke = INK, width = 3, dash, fill = 'none' } = options
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

export function arrow(x1, y1, x2, y2, options = {}) {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const { head = 11 } = options
  const wing = (turn) =>
    `${(x2 - head * Math.cos(angle + turn)).toFixed(1)} ${(y2 - head * Math.sin(angle + turn)).toFixed(1)}`
  return (
    path(`M${x1} ${y1}L${x2} ${y2}`, options) +
    path(`M${wing(0.6)}L${x2} ${y2}L${wing(-0.6)}`, { ...options, dash: undefined })
  )
}

export const group = (content, { opacity = 1, x = 0, y = 0, scale = 1 } = {}) =>
  opacity <= 0
    ? ''
    : `<g opacity="${opacity.toFixed(3)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale})">${content}</g>`

/** Appears at a moment between 0 and 1 and moves up a little. */
export function appear(time, start, content) {
  const share = ease(time, start, start + 0.08)
  return group(content, { opacity: share, y: (1 - share) * 14 })
}

export const check = (x, y, color = GREEN) =>
  path(`M${x} ${y}l6 7 12-15`, { stroke: color, width: 4 })
export const cross = (x, y, color = RED) =>
  path(`M${x} ${y - 8}l14 15m0-15l-14 15`, { stroke: color, width: 4 })

export function pill(x, y, label, color = ACCENT, width = label.length * 11.4 + 30) {
  return (
    box(x, y, width, 36, { fill: TINTS[color], radius: 18 }) +
    text(x + width / 2, y + 25, label, { size: 20, weight: 650, fill: color, anchor: 'middle' })
  )
}

/** Something that is handed from one program to the next. */
export const parcel = (x, y, label, width = 88) =>
  box(x - width / 2, y - 28, width, 56, { fill: ACCENT, radius: 8 }) +
  text(x, y + 7, label, { size: 20, weight: 700, fill: '#fff', anchor: 'middle' })

export const ROOM = { width: 640, height: 600 }

export const room = (place, title, content) =>
  text(36, 50, place, { size: 20, weight: 600, fill: SOFT }) +
  text(36, 86, title, { size: 30, weight: 700 }) +
  content
