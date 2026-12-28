import { buildBag } from './bag.js'
import { buildPlaster } from './plaster.js'
import { buildWood } from './wood.js'

const models = {
  bag: () => buildBag('bag', { seed: 5, turn: -0.055 }),
  wood: buildWood,
  plaster: buildPlaster,
}

const chosen = process.argv.slice(2)
await Promise.all((chosen.length ? chosen : Object.keys(models)).map((name) => models[name]()))
