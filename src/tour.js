const BESIDE_VIDEO = matchMedia('(min-width: 1100px)')

/** Chapters of the video. They stand beside it on wide screens and fold up below it on narrow ones. */
export function connectTour() {
  const video = document.querySelector('.tour video')
  const list = document.querySelector('.tour details')
  const chapters = [...list.querySelectorAll('button')].map((button) => ({
    button,
    start: Number(button.dataset.at),
  }))

  const arrange = () => (list.open = BESIDE_VIDEO.matches)
  BESIDE_VIDEO.addEventListener('change', arrange)
  arrange()

  function playFrom(start) {
    const play = () => {
      video.currentTime = start
      video.play()
    }
    if (video.readyState > 0) return play()
    video.addEventListener('loadedmetadata', play, { once: true })
    video.load()
  }

  chapters.forEach(({ button, start }) =>
    button.addEventListener('click', () => {
      playFrom(start)
      if (!BESIDE_VIDEO.matches) video.scrollIntoView({ block: 'center' })
    }),
  )

  video.addEventListener('timeupdate', () => {
    const current = chapters.findLast(({ start }) => start <= video.currentTime + 0.1)
    chapters.forEach((chapter) =>
      chapter.button.setAttribute('aria-current', String(chapter === current)),
    )
  })
}
