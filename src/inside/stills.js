/** Writes the pictures for browsers without the script. */
import { mkdirSync, writeFileSync } from 'node:fs'
import { ROOM } from './draw.js'
import { drawMap, drawStation, STATIONS, WORLD } from './map.js'

const folder = new URL('../../inside/', import.meta.url)
const picture = ({ x = 0, y = 0, width, height }, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${width} ${height}">${content}</svg>\n`
const map = (hidden) => picture(WORLD, `<style>${hidden}{display:none}</style>${drawMap()}`)

mkdirSync(folder, { recursive: true })
writeFileSync(new URL('map.svg', folder), map('.way,.missing'))
writeFileSync(new URL('boundaries.svg', folder), map('.way'))
for (const id of Object.keys(STATIONS)) {
  writeFileSync(new URL(`${id}.svg`, folder), picture(ROOM, drawStation(id, 1)))
}
