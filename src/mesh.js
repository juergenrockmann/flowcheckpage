import { BufferAttribute, BufferGeometry } from 'three'

const POSITION_RANGE = 1.2

/** Reads a mesh that model/output.js has stored. */
export function readMesh(bytes) {
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
  const [vertices, corners] = new Uint32Array(buffer, 0, 2)
  const uvStart = 8 + vertices * 6
  const indexStart = uvStart + vertices * 4
  const positions = Float32Array.from(
    new Int16Array(buffer, 8, vertices * 3),
    (value) => (value / 32767) * POSITION_RANGE,
  )
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('uv', new BufferAttribute(new Uint16Array(buffer, uvStart, vertices * 2), 2, true))
  geometry.setIndex(new BufferAttribute(new Uint16Array(buffer, indexStart, corners), 1))
  geometry.computeVertexNormals()
  return geometry
}
