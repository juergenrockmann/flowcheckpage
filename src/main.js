import { createStoryScene } from './scene.js'
import {
  BEAT_COUNT,
  clamp,
  clockAt,
  isRewinding,
  isSecondEvening,
  nightAt,
  progressAt,
} from './timeline.js'
import { connectTour } from './tour.js'

const FOLLOW_SPEED = 7
const NOTE_MARGIN = 12
const NOTE_TOP = 112
const READABLE = { before: -0.3, after: 0.36 }
const REWIND_READABLE = { before: -0.6, after: 0.64 }
const HEADER_HEIGHT = 64
const INTRODUCTION = -1
const SETTLED = 0.0004
const SLOW_FRAME_MS = 34
const FRAMES_TO_JUDGE = 40
const COLORS = [
  '#e8edfb',
  '#e8edfb',
  '#fbeac4',
  '#f9d9db',
  '#eceae6',
  '#f9d9db',
  '#e1e4ec',
  '#e8edfb',
  '#f9d9db',
  '#fbeac4',
  '#d9f0e2',
]
const NIGHT = [22, 28, 48]

const root = document.documentElement
const story = document.querySelector('.story')
const canvas = document.querySelector('.world')
const beats = [...document.querySelectorAll('.beat')]
const clocks = document.querySelectorAll('.clock')
const notes = Object.fromEntries(
  [...document.querySelectorAll('.note')].map((element) => [element.dataset.note, element]),
)

const channels = (hex) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))
const palette = COLORS.map(channels)
const blend = (from, to, share) =>
  from.map((value, index) => Math.round(value + (to[index] - value) * share))

function background(storyTime) {
  const beat = clamp(Math.floor(storyTime), 0, palette.length - 2)
  const share = clamp((storyTime - beat - 0.45) / 0.4)
  return blend(blend(palette[beat], palette[beat + 1], share), NIGHT, nightAt(storyTime) * 0.92)
}

function scrolledStoryTime() {
  const { top, height } = story.getBoundingClientRect()
  // The introduction above the story is the time before it.
  if (top > 0) return Math.max(-top / innerHeight, INTRODUCTION)
  return clamp(-top / (height - innerHeight)) * (BEAT_COUNT - 1)
}

/** Page parts around the picture: text, clock, color and notes. */
function showPage(storyTime) {
  beats.forEach((beat, index) => {
    // The text about rewinding stays as long as the evening runs back.
    const reach = beat.classList.contains('rewind') ? REWIND_READABLE : READABLE
    const distance = storyTime - index
    beat.classList.toggle('on', distance > reach.before && distance < reach.after)
    beat.classList.toggle('past', distance >= reach.after)
  })
  const introducing = storyTime < READABLE.before
  root.classList.toggle('introducing', introducing)
  root.classList.toggle(
    'reading',
    introducing || beats.some((beat) => beat.classList.contains('on')),
  )
  clocks.forEach((clock) => (clock.textContent = clockAt(storyTime)))
  root.classList.toggle('rewinding', isRewinding(storyTime))
  root.classList.toggle('second', isSecondEvening(storyTime))
  root.classList.toggle('night', nightAt(storyTime) > 0.5)
  root.classList.toggle('timed', storyTime > 0.6)
  root.style.setProperty('--progress', progressAt(storyTime).toFixed(4))
  root.style.setProperty('--ground', `rgb(${background(storyTime).join(' ')})`)
}

/** Below the story, the header no longer belongs to the evening. */
function leaveStory() {
  root.classList.toggle('after', story.getBoundingClientRect().bottom < HEADER_HEIGHT)
}

function placeNotes(current) {
  const shown = new Set(current.filter(({ inView }) => inView).map(({ id }) => id))
  Object.entries(notes).forEach(([id, note]) => note.classList.toggle('on', shown.has(id)))
  current.forEach(({ id, x, y }) => {
    const half = notes[id].offsetWidth / 2 + NOTE_MARGIN
    const left = clamp(x, half, innerWidth - half)
    const top = Math.max(y, NOTE_TOP)
    notes[id].style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) translate(-50%, -100%)`
  })
}

function run(scene) {
  let storyTime = scrolledStoryTime()
  let scheduled = false
  let previous = 0
  let slowFrames = 0
  let judgedFrames = 0
  const pointer = { x: 0, y: 0 }
  const pointerGoal = { x: 0, y: 0 }

  function resize() {
    scene.resize(canvas.clientWidth, canvas.clientHeight)
    schedule()
  }

  function schedule() {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(frame)
  }

  /** Uses fewer pixels when this device cannot keep up. */
  function judge(elapsed) {
    if (judgedFrames >= FRAMES_TO_JUDGE || elapsed > 250) return
    judgedFrames++
    if (elapsed > SLOW_FRAME_MS) slowFrames++
    if (judgedFrames === FRAMES_TO_JUDGE && slowFrames > FRAMES_TO_JUDGE / 2) {
      scene.resize(canvas.clientWidth, canvas.clientHeight, 1)
    }
  }

  function frame(now) {
    scheduled = false
    const continuing = previous > 0
    const elapsed = continuing ? now - previous : 16
    if (continuing) judge(elapsed)
    const share = 1 - Math.exp((-FOLLOW_SPEED * Math.min(elapsed, 60)) / 1000)
    const goal = scrolledStoryTime()
    storyTime += (goal - storyTime) * share
    pointer.x += (pointerGoal.x - pointer.x) * share
    pointer.y += (pointerGoal.y - pointer.y) * share
    const settled =
      Math.abs(goal - storyTime) < SETTLED &&
      Math.abs(pointerGoal.x - pointer.x) + Math.abs(pointerGoal.y - pointer.y) < 0.002
    if (settled) storyTime = goal

    scene.render(storyTime, pointer)
    showPage(storyTime)
    leaveStory()
    placeNotes(scene.notes(storyTime))

    // Nothing is drawn while nothing moves.
    previous = settled ? 0 : now
    if (!settled) schedule()
  }

  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', resize)
  addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return
    pointerGoal.x = (event.clientX / innerWidth) * 2 - 1
    pointerGoal.y = (event.clientY / innerHeight) * 2 - 1
    schedule()
  })
  resize()
}

/** Without WebGL or with reduced motion, the page stays a plain story with one picture per beat. */
async function start() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  try {
    const scene = await createStoryScene(canvas)
    run(scene)
  } catch (error) {
    root.classList.remove('live')
    console.warn('The 3D scene is not available. The pictures are shown instead.', error)
  }
}

connectTour()
start()
