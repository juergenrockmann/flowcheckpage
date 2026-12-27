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
| `src/scene.js`, `src/bag.js` | The 3D scene, its camera and the bags |
| `src/tour.js` | Chapters of the video |
| `story.js` | Built from `src`, contains Three.js and the shop pages. Do not edit |
| `stills` | Pictures of the scene for browsers without WebGL, without the script or with reduced motion |

After a change in `src`, build and commit `story.js`:

```bash
npm ci
npm run build
```

Open `index.html` directly in a browser to try it. If the scene looks different afterwards, renew the pictures in
`stills` as well.
