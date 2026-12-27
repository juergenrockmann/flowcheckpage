import { clamp, ease, mix, REWIND } from './timeline.js'

/** Where bags stand on the lane. */
const PLACES = { firstOrder: 0.4, emil: -1.55, test: -0.6, edge: 5.28, delivered: 9.25, thanks: 8 }
const QUEUE_COMPLETE = 4.1
const QUEUE_GAP = 0.8
const QUEUE_ENTRY = -4.3
const RETRY = 7

const way = (from, to, share) => ({ from, to, share })

/** How far the button has fallen: 0 in its place, above 1 out of sight. */
const falling = (time, start, end) => Math.max(0, (time - start) / (end - start))

function queueBag(evening, index) {
  const start = 3.3 + index * 0.045
  return {
    ...way(QUEUE_ENTRY, PLACES.edge - (index + 1) * QUEUE_GAP, ease(evening, start, start + 0.32)),
    size: ease(evening, start, start + 0.05),
  }
}

/** Emil tries twice more, then his bag stays where it is. */
function attemptsAt(evening) {
  if (evening >= 3.25) return 0
  return Math.max(0, Math.sin((evening - 3) * Math.PI * 8)) * ease(evening, 2.98, 3.02)
}

/** The evening without FlowCheck. */
function firstEvening(evening) {
  return {
    firstOrder: way(PLACES.firstOrder, PLACES.delivered, ease(evening, 0.55, 1.55)),
    emil: {
      ...way(PLACES.emil, PLACES.edge, ease(evening, 2.38, 2.98)),
      attempts: attemptsAt(evening),
      greeting: 1 - ease(evening, 0.1, 0.6),
    },
    test: { ...way(PLACES.test, PLACES.edge, 0), size: 0 },
    queue: (index) => queueBag(evening, index),
    deployment: ease(evening, 1.72, 2.08),
    buttonFall: falling(evening, 2.36, 2.66),
  }
}

/** The same evening with FlowCheck: its test order finds the missing button before Emil does. */
function secondEvening(time) {
  const start = firstEvening(1)
  const restored = time > 9.3
  return {
    firstOrder: {
      ...start.firstOrder,
      share: mix(start.firstOrder.share, 1, ease(time, RETRY, 7.4)),
    },
    emil: { ...way(PLACES.emil, PLACES.thanks, ease(time, 9.5, 9.98)), attempts: 0, greeting: 0 },
    test: {
      ...(restored
        ? way(PLACES.edge, PLACES.thanks, ease(time, 9.36, 9.56))
        : way(PLACES.test, PLACES.edge, ease(time, 7.62, 8))),
      size: ease(time, 7.52, 7.6) * (1 - ease(time, 9.56, 9.64)),
    },
    queue: (index) => queueBag(1, index),
    deployment: ease(time, 7.38, 7.56) - ease(time, 9.1, 9.28),
    buttonFall: restored ? 0 : clamp(falling(time, 7.54, 7.64), 0, 1.5) * (1 - ease(time, 9.2, 9.3)),
  }
}

/** Time inside the first evening. To rewind, the camera steps back first. Then the evening runs backwards. */
function eveningAt(storyTime) {
  if (storyTime <= REWIND.start) return Math.min(storyTime, QUEUE_COMPLETE)
  return mix(QUEUE_COMPLETE, 1, clamp((storyTime - REWIND.start) / (REWIND.end - REWIND.start)))
}

export const stageAt = (storyTime) =>
  storyTime > RETRY ? secondEvening(storyTime) : firstEvening(eveningAt(storyTime))
