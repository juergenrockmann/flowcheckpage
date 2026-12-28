import { CanvasTexture, SRGBColorSpace, TextureLoader } from 'three'

const SHARPNESS = 16
const loader = new TextureLoader()

/** A picture with measured values, such as directions or roughness. */
export async function loadValues(url) {
  const texture = await loader.loadAsync(url)
  texture.anisotropy = SHARPNESS
  return texture
}

export async function loadColors(url) {
  const texture = await loadValues(url)
  texture.colorSpace = SRGBColorSpace
  return texture
}

export function paintColors(width, height, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  paint(canvas.getContext('2d'), width, height)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = SHARPNESS
  return texture
}
