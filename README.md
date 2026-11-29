# The Goodness Kitchen: landing page

Concept demo by Renegade. This is not the official Goodness Kitchen website.

Built with React (JavaScript), Vite, GSAP and three.js.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build
```

On Vercel, import the repo and use the Vite preset.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/content.js` | Editable copy and links |
| `src/components/sections/` | One file per page section |
| `src/components/layout/` | Navigation, footer, logo |
| `src/components/ui/` | Reusable pieces: magnetic link, tilt card, split heading, counter |
| `src/hooks/` | Scroll reveals and in-page scrolling |
| `src/lib/gsap.js` | GSAP plugin setup |
| `src/three/createGoodnessBox.js` | The 3D box |
| `src/styles/index.css` | All styles |

## How the animations work in React

- **`useGSAP` instead of `useEffect`:** it undoes the animations and scroll triggers a component created when that component unmounts.
- **Scoped selectors:** `{ scope: ref }` means `.step` only matches elements inside that component.
- **Pinned sections:** GSAP wraps a pinned element in a new div, so each pinned element sits inside the component's own `<section>`.
- **3D box state:** GSAP changes a ref object and the render loop reads it. React does not re-render on each frame.
- **Cleanup:** the 3D box cancels its render loop and frees GPU memory in `dispose()`.
- **Reduced motion:** animations are wrapped in `gsap.matchMedia()`, and the page shows all content without pinning.

`three` is pinned to 0.128.0, the version the original page used. Newer versions changed colour and lighting behaviour, so upgrade it as a separate task and compare the box visually.

## Before launch

- Add the real PickMe Food link (`PICKME_URL` in `src/data/content.js`).
- Replace the AI-generated placeholder photos.
- Confirm the health claims and contact details with The Goodness Kitchen.
