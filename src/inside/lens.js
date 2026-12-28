/** Shape that connects a station on the map with its enlarged inside, like the light of a magnifier. */
export function lensBetween(id, map, detail) {
  const station = map.querySelector(`[data-station="${id}"] .shape`).getBoundingClientRect()
  const { right, top, bottom } = detail.getBoundingClientRect()
  const points = [
    [right - 1, top + 24],
    [station.left, station.top + 5],
    [station.left, station.bottom - 5],
    [right - 1, bottom - 24],
  ]
  return `M${points.map((point) => point.map((value) => value.toFixed(1)).join(' ')).join('L')}Z`
}
