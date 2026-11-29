import { useId } from 'react';

const PALETTES = [
  ['#5aa832', '#2f7a1d'],
  ['#7cc242', '#3f8f26'],
];

/** A basil leaf drawn in SVG. `variant` picks one of two greens. */
export default function Leaf({ variant = 0 }) {
  const id = useId();
  const [c1, c2] = PALETTES[variant % PALETTES.length];
  return (
    <svg viewBox="0 0 60 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <path d="M30 2C52 22 60 52 46 78 40 90 33 97 30 98 27 97 20 90 14 78 0 52 8 22 30 2Z" fill={`url(#${id})`} />
      <path d="M30 8C31 40 31 70 30 96" stroke="rgba(255,255,255,.35)" strokeWidth="1.6" fill="none" />
      <path
        d="M30 34 44 24M30 50 47 40M30 66 44 58M30 34 17 25M30 50 14 41M30 66 16 59"
        stroke="rgba(255,255,255,.18)"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}
