import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { heroLeaves, heroSalads } from '../data/content.js';
import { useCart } from '../context/CartContext.jsx';
import Leaf from './Leaf.jsx';

const N = heroSalads.length;
// Slot k on the dashed orbit sits at this angle (degrees, clockwise from 3 o'clock).
// k = 0 is the bowl in the middle; 1–4 are the visible thumbnails.
const angleFor = (k) => 270 - 30 * k;
const offsetOf = (i, current) => (i - current + N) % N;
const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function place(el, k, forceHidden = false) {
  el.style.setProperty('--a', `${angleFor(k)}deg`);
  const visible = !forceHidden && k >= 1 && k <= 4;
  el.style.opacity = visible ? 1 : 0;
  el.style.pointerEvents = visible ? 'auto' : 'none';
}

export default function Hero() {
  const { add } = useCart();
  const [current, setCurrent] = useState(0); // salad the carousel is moving to
  const [textIdx, setTextIdx] = useState(0); // salad whose title/price/text is shown
  const [plateIdx, setPlateIdx] = useState(0); // salad in the big bowl
  const [textOut, setTextOut] = useState(false);
  const [qty, setQty] = useState(2);

  const busy = useRef(false);
  const dir = useRef(0);
  const prevOffsets = useRef(null);
  const thumbRefs = useRef([]);
  const plateRef = useRef(null);

  // 1) Orbit: move every thumbnail to its new slot. Thumbnails that wrap
  //    around snap (unseen) to just outside the visible arc, then glide in.
  useLayoutEffect(() => {
    const prev = prevOffsets.current;
    thumbRefs.current.forEach((el, i) => {
      if (!el) return;
      const k = offsetOf(i, current);
      const old = prev ? prev[i] : k;
      const wrapped = dir.current > 0 ? k > old : dir.current < 0 ? k < old : false;
      if (wrapped) {
        el.classList.add('no-anim');
        place(el, dir.current > 0 ? k + 1 : k - 1, true);
        void el.offsetWidth; // flush styles so the snap isn't animated
        el.classList.remove('no-anim');
      }
      place(el, k);
    });
    prevOffsets.current = heroSalads.map((_, i) => offsetOf(i, current));
  }, [current]);

  // 2) Bowl + text: spin the old bowl out, swap the photo, spin the new one in.
  useEffect(() => {
    if (current === plateIdx) return undefined;

    if (reducedMotion()) {
      setTextIdx(current);
      setPlateIdx(current);
      busy.current = false;
      return undefined;
    }

    setTextOut(true);
    const textTimer = setTimeout(() => {
      setTextIdx(current);
      setTextOut(false);
    }, 320);

    const plate = plateRef.current;
    let inAnim;
    const outAnim = plate.animate(
      [
        { transform: 'translate(-50%,-50%) rotate(0) scale(1)', opacity: 1 },
        { transform: 'translate(-50%,-50%) rotate(-140deg) scale(.6)', opacity: 0 },
      ],
      { duration: 450, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' },
    );
    outAnim.onfinish = () => {
      setPlateIdx(current);
      inAnim = plate.animate(
        [
          { transform: 'translate(-50%,-50%) rotate(140deg) scale(.6)', opacity: 0 },
          { transform: 'translate(-50%,-50%) rotate(0) scale(1)', opacity: 1 },
        ],
        { duration: 650, easing: 'cubic-bezier(.2,.9,.3,1.15)', fill: 'forwards' },
      );
      inAnim.onfinish = () => {
        busy.current = false;
      };
    };

    return () => {
      clearTimeout(textTimer);
      outAnim.onfinish = null;
      if (inAnim) inAnim.onfinish = null;
    };
    // plateIdx is intentionally left out: this runs when the target changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const goTo = useCallback(
    (i, hint) => {
      if (busy.current || i === current) return;
      busy.current = true;
      const forward = (i - current + N) % N;
      dir.current = hint || (forward <= N / 2 ? 1 : -1);
      setCurrent(i);
    },
    [current],
  );
  const next = useCallback(() => goTo((current + 1) % N, 1), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + N) % N, -1), [current, goTo]);

  // Arrow keys move the carousel too.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const s = heroSalads[textIdx];
  const swap = `swap${textOut ? ' out' : ''}`;

  return (
    <section className="hero" id="home">
      <div className="bg-circle" aria-hidden="true" />

      <div className="stage reveal" style={{ animationDelay: '.25s' }}>
        <div className="stage-inner">
          <svg className="orbit" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="99.4" />
          </svg>
          <div className="plate" ref={plateRef}>
            <img src={heroSalads[plateIdx].img} alt={heroSalads[plateIdx].name} />
          </div>
          <div>
            {heroSalads.map((salad, i) => (
              <button
                key={salad.name}
                ref={(el) => {
                  thumbRefs.current[i] = el;
                }}
                className="thumb"
                aria-label={`Show ${salad.name}`}
                onClick={() => goTo(i)}
              >
                <img src={salad.img} alt="" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden="true">
        {heroLeaves.map(([x, y, w, rot, blur, dx, dy, delay, hideSm], idx) => (
          <div
            key={idx}
            className={`leaf reveal${blur ? ' blur' : ''}${hideSm ? ' hide-sm' : ''}`}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${w}vw`,
              minWidth: 22,
              '--rot': `${rot}deg`,
              '--dx': dx,
              '--dy': dy,
              transform: `rotate(${rot}deg)`,
              animation: `rise .9s ${0.4 + idx * 0.08}s cubic-bezier(.2,.8,.2,1) forwards, float ${
                5 + (idx % 3)
              }s ${delay}s ease-in-out infinite`,
            }}
          >
            <Leaf variant={idx} />
          </div>
        ))}
      </div>

      <div className="content">
        <h1 className={`${swap} reveal`} style={{ animationDelay: '.35s' }}>
          {s.name}
        </h1>
        <p className={`price ${swap} reveal`} style={{ animationDelay: '.42s' }}>
          ${s.price.toFixed(2)}
        </p>
        <p className={`desc ${swap} reveal`} style={{ animationDelay: '.5s' }}>
          {s.desc}
        </p>

        <div className="actions reveal" style={{ animationDelay: '.58s' }}>
          <div className="qty">
            <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              −
            </button>
            <output aria-live="polite">{String(qty).padStart(2, '0')}</output>
            <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))}>
              +
            </button>
          </div>
          <button className="order" onClick={() => add(qty)}>
            Order Now
          </button>
        </div>

        <div className="pager reveal" style={{ animationDelay: '.66s' }}>
          <button className="prev" onClick={prev}>
            <span className="line" />
            Previous
          </button>
          <button className="next" onClick={next}>
            Next
            <span className="line" />
          </button>
        </div>
      </div>

      <div className="tagline reveal" style={{ animationDelay: '.75s' }}>
        <span>Stay Healthy</span>
        <span>Stay Safe</span>
      </div>
    </section>
  );
}
