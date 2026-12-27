/**
 * The story is a pure function of one number, the story time. Beat n is told around time n.
 * Scrolling moves the story time, so everything also works backwards.
 */
export const BEAT_COUNT = 11
export const REWIND = { stepBack: 5.35, start: 5.75, end: 6.6 }

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))
export const mix = (from, to, share) => from + (to - from) * share
/** Share of the way from start to end, with a soft beginning and end. */
export const ease = (value, start, end) => {
  const share = clamp((value - start) / (end - start))
  return share * share * (3 - 2 * share)
}

/** Value between the two nearest keys. Before the first and after the last key, it stays the same. */
function valueAt(keys, storyTime) {
  const next = keys.findIndex(([time]) => time >= storyTime)
  if (next === 0) return keys[0][1]
  if (next === -1) return keys.at(-1)[1]
  const [fromTime, from] = keys[next - 1]
  const [toTime, to] = keys[next]
  return mix(from, to, (storyTime - fromTime) / (toTime - fromTime))
}

const at = (hours, minutes) => hours * 60 + minutes
const NEXT_DAY = 24

/** The clock stands still while the text of a beat can be read. */
const CLOCK = [
  [0.3, at(17, 56)],
  [0.7, at(17, 58)],
  [1.3, at(17, 58)],
  [1.7, at(18, 2)],
  [2.3, at(18, 2)],
  [2.7, at(18, 10)],
  [3.3, at(18, 10)],
  [3.7, at(NEXT_DAY + 8, 30)],
  [4.3, at(NEXT_DAY + 8, 30)],
  [4.7, at(NEXT_DAY + 8, 41)],
  [REWIND.stepBack, at(NEXT_DAY + 8, 41)],
  [5.78, at(NEXT_DAY + 8, 30)],
  [6.05, at(18, 10)],
  [6.33, at(18, 2)],
  [REWIND.end, at(17, 58)],
  [7.3, at(17, 58)],
  [7.45, at(18, 2)],
  [7.65, at(18, 2)],
  [7.7, at(18, 3)],
  [8.6, at(18, 3)],
  [8.7, at(18, 4)],
  [9.25, at(18, 4)],
  [9.7, at(18, 10)],
]

/** Place on the time line. Its four marks are a third apart. */
const PROGRESS = [
  [1, 0],
  [2, 1 / 3],
  [3, 2 / 3],
  [4, 1],
  [5.78, 1],
  [6.05, 2 / 3],
  [6.33, 1 / 3],
  [REWIND.end, 0],
  [7.2, 0],
  [7.45, 1 / 3],
  [8, 2 / 3],
  [9.25, 0.74],
  [10, 1],
]

export function clockAt(storyTime) {
  const minutes = Math.round(valueAt(CLOCK, storyTime))
  const pad = (value) => String(value).padStart(2, '0')
  return `${pad(Math.floor(minutes / 60) % 24)}:${pad(minutes % 60)}`
}

export const progressAt = (storyTime) => valueAt(PROGRESS, storyTime)

export const isRewinding = (storyTime) => storyTime > REWIND.stepBack && storyTime < REWIND.end

/** The second evening, this time with FlowCheck. */
export const isSecondEvening = (storyTime) => storyTime >= REWIND.end

/** 0 by day, 1 in the middle of the night between beat 3 and beat 4. */
export const nightAt = (storyTime) => ease(storyTime, 3.35, 3.55) * (1 - ease(storyTime, 3.62, 3.82))
