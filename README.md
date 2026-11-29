# Salad — healthy food landing page

A food-seller landing page built with React (JavaScript) and Vite. The design is a replica of a [food landing page concept by uiuxzaid](https://www.pinterest.com/pin/1109504058208195231/).

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build
```

On Vercel, import the repo and use the Vite preset.

## Sections

1. **Hero:** a salad carousel. Previous/Next, the arrow keys or a click on a thumbnail spin the bowls around the dashed orbit and swap the title, price and description. It also has a quantity stepper and an Order Now button.
2. **Fuel Your Body:** copy, a salmon plate that turns as you scroll, and falling basil leaves.
3. **Our Popular Menu:** category tabs filter the cards. Explore More shows the full menu, and Add to cart updates the cart badge.
4. **Footer:** address, opening hours, quick links and social links.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/content.js` | All copy, prices, menu items, categories and image paths |
| `src/components/` | One file per section, plus `Reveal`, `Leaf` and `Icons` |
| `src/context/CartContext.jsx` | Cart count shared by the hero and the menu cards |
| `src/hooks/useInView.js` | Scroll-into-view detection for reveals |
| `src/hooks/useScroll.js` | Scroll-linked effects (header, plate spin) and the active nav link |
| `src/styles/index.css` | All styles |
| `public/images/` | Salad photos (AI-generated in Canva) |

## How the animations work in React

There are no animation libraries. Everything uses React state, CSS and the browser's Web Animations API.

- **Orbit carousel (`Hero.jsx`):** each thumbnail sits on the orbit by angle (`--a`), and CSS transitions move it between slots. A `useLayoutEffect` snaps any thumbnail that wraps around to just outside the visible arc before the browser paints, so it glides in rather than sweeping across the whole circle.
- **Bowl swap:** `element.animate()` spins the old bowl out, React state swaps the photo, and a second animation spins the new bowl in. A `busy` ref ignores clicks until the animation finishes.
- **Scroll reveals:** `<Reveal>` uses an `IntersectionObserver` hook and adds the `in` class once.
- **Scroll-linked motion:** `useScroll` runs at most once per animation frame and writes styles straight to the element through a ref. Spinning the plate therefore does not re-render React on every scroll event.
- **Menu cards:** cards mount with a CSS "pop" animation. Cards that stay visible keep their `key`, so changing tabs doesn't replay it on them.
- **Reduced motion:** with `prefers-reduced-motion`, the CSS turns animations off and the carousel swaps instantly.

## Before launch

- Replace the sample menu names, prices and ratings in `src/data/content.js`.
- Replace the placeholder contact details and social links.
- The paneer, cabbage and crunchy photos are lower resolution than the others. Re-export them at 800px or more.
