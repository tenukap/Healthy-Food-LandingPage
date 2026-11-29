import { useRef, useState } from 'react';
import { fuel } from '../data/content.js';
import { useScroll } from '../hooks/useScroll.js';
import Leaf from './Leaf.jsx';
import Reveal from './Reveal.jsx';

// Random but stable: built once per mount, not on every render.
function makeFallingLeaves(count = 9) {
  return Array.from({ length: count }, (_, i) => ({
    left: 38 + Math.random() * 20,
    width: 1.4 + Math.random() * 2.6,
    blur: i % 3 === 0,
    rot: Math.random() * 360,
    drift: (Math.random() - 0.5) * 18,
    duration: 9 + Math.random() * 7,
    delay: -Math.random() * 14,
  }));
}

export default function Fuel() {
  const [leaves] = useState(() => makeFallingLeaves());
  const imgRef = useRef(null);

  // The plate turns slowly as you scroll (no re-render: style is set directly).
  useScroll((y) => {
    if (imgRef.current) imgRef.current.style.setProperty('--spin', `${y * 0.12}deg`);
  });

  return (
    <section className="fuel" id="about">
      <div className="fuel-copy">
        <Reveal as="h2">
          Fuel Your Body with
          <br />
          <em>Nutrient-Rich</em> Salads
        </Reveal>
        {fuel.paragraphs.map((p, i) => (
          <Reveal as="p" key={i} delay={80 * (i + 1)}>
            {p}
          </Reveal>
        ))}
        <Reveal as="a" href="#menu" className="btn-dark" delay={240}>
          Order Now
        </Reveal>
      </div>

      <Reveal className="fuel-art" delay={120}>
        <div className="fuel-ring" aria-hidden="true" />
        <div className="fuel-plate">
          <img ref={imgRef} src={fuel.img} alt="Grilled salmon salad on a white plate" loading="lazy" />
        </div>
      </Reveal>

      <div className="falling" aria-hidden="true">
        {leaves.map((l, i) => (
          <div
            key={i}
            className={`leaf${l.blur ? ' blur' : ''}`}
            style={{
              left: `${l.left}%`,
              top: 0,
              width: `${l.width}vw`,
              minWidth: 18,
              '--rot': `${l.rot}deg`,
              '--drift': `${l.drift}vw`,
              '--d': `${l.duration}s`,
              '--delay': `${l.delay}s`,
            }}
          >
            <Leaf variant={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
