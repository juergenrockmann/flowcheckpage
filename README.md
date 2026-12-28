# FlowCheck website

The page is published with GitHub Pages from the root of this repository. It consists of static files and loads nothing
from other servers.

It tells one evening from the view of a shop, its developer and a customer, first without and then with FlowCheck. The
scene is drawn with Three.js.

| Path | Content |
| --- | --- |
| `index.html` | Texts, layout and styles |
| `favicon.svg` | Icon of the browser tab |
| `src/timeline.js` | Clock, time line and length of the story |
| `src/choreography.js` | Which bag is where at which moment |
| `src/scene.js` | Camera, light and movement of the 3D scene |
| `src/bag.js`, `src/monitor.js`, `src/table.js`, `src/beans.js`, `src/shop-button.js` | The things in the scene |
| `src/studio.js` | Lamps of the photo studio that light the scene |
| `model` | Calculates shapes and surfaces. Not part of the page |
| `src/models` | Results of `model`. Do not edit |
| `src/tour.js` | Chapters of the video |
| `story.js` | Built from `src`, contains Three.js and the shop pages. Do not edit |
| `stills` | Pictures of the scene for browsers without WebGL, without the script or with reduced motion |

## Realistic things

Shapes and surfaces are calculated instead of drawn, so no pictures of others are used. One unit is 195 mm, the height
of a real bag for 250 g of coffee.

- `model/foil.js` simulates the bag: foil that bends but does not stretch, filled with beans that need a fixed space.
- `model/bag.js` stores the fine result as pictures on a simpler shape. It adds the weld seam, zipper, valve and label.
- `model/wood.js` cuts the oak boards out of simulated trunks with year rings and pores. `model/plaster.js` makes the
  plinths.

`npm run build:models` calculates everything again in about twenty seconds. The result is always the same.

## Building

After a change in `src`, build and commit `story.js`:

```bash
npm ci
npm run build
```

Open `index.html` directly in a browser to try it. If the scene looks different afterwards, renew the pictures in
`stills` as well.
