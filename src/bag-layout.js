/** Shape of the flat bag. Its height is 1, a real one for 250 g measures 125 x 195 x 65 mm. */
export const WIDTH = 125 / 195
export const DEPTH = 65 / 195
export const PERIMETER = 2 * (WIDTH + DEPTH)
export const SEAL = 0.055
/** The paper label on the front, measured from the lower left corner. */
export const LABEL = { left: 0.125 * WIDTH, right: 0.875 * WIDTH, bottom: 0.13, top: 0.69 }
export const VALVE = { along: WIDTH / 2, flat: 0.785, radius: 0.034 }
export const ZIPPER = 0.875

/** Where the panels are in the textures. The back is hardly seen and gets little room. */
export const PANELS = [
  { from: 0, to: WIDTH, left: 0.004, right: 0.496 },
  { from: WIDTH, to: WIDTH + DEPTH, left: 0.504, right: 0.716 },
  { from: WIDTH + DEPTH, to: 2 * WIDTH + DEPTH, left: 0.944, right: 0.996 },
  { from: 2 * WIDTH + DEPTH, to: PERIMETER, left: 0.724, right: 0.936 },
]
export const FRONT = PANELS[0]
