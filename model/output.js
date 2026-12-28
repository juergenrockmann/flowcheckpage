import { mkdir, stat, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const FOLDER = new URL('../src/models/', import.meta.url)
const POSITION_RANGE = 1.2

async function report(file) {
  console.log(file.pathname.split('/').at(-1), `${Math.round((await stat(file)).size / 1024)} KB`)
}

export async function savePicture(name, pixels, { width, height }, options) {
  await mkdir(FOLDER, { recursive: true })
  const file = new URL(name, FOLDER)
  const channels = pixels.length / width / height
  await sharp(pixels, { raw: { width, height, channels } })
    .webp({ effort: 6, smartSubsample: true, ...options })
    .toFile(file.pathname)
  await report(file)
}

/**
 * Stores a mesh in 16-bit numbers: count of vertices and indices, then positions, texture places and indices.
 * src/mesh.js reads it.
 */
export async function saveMesh(name, { positions, uvs, indices }) {
  await mkdir(FOLDER, { recursive: true })
  const file = new URL(name, FOLDER)
  const vertices = positions.length / 3
  if (vertices > 65535) throw new Error(`${name} has too many vertices for 16-bit indices`)
  await writeFile(
    file,
    Buffer.concat([
      Buffer.from(Uint32Array.of(vertices, indices.length).buffer),
      Buffer.from(Int16Array.from(positions, (value) => Math.round((value / POSITION_RANGE) * 32767)).buffer),
      Buffer.from(Uint16Array.from(uvs, (value) => Math.round(value * 65535)).buffer),
      Buffer.from(Uint16Array.from(indices).buffer),
    ]),
  )
  await report(file)
}
