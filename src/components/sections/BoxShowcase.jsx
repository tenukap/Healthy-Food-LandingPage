import { useEffect, useRef } from 'react';
import { gsap, useGSAP, MOTION_OK, prefersReducedMotion } from '../../lib/gsap.js';
import { BOX_CALLOUTS } from '../../data/content.js';

const START_ROTATION = -0.35;

export default function BoxShowcase() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  // plain mutable object: GSAP writes it, the render loop reads it, React never re-renders
  const boxState = useRef({ rot: START_ROTATION, lid: 0 });

  // scroll timeline: pin, open the lid, spin 360°, bring in the callouts
  useGSAP(
    () => {
      const mm = gsap.matchMedia(sectionRef.current);
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.box-pin', start: 'top top', end: '+=2400', scrub: 1, pin: true },
        });
        tl.fromTo(
          boxState.current,
          { rot: START_ROTATION, lid: 0 },
          { rot: Math.PI * 2 + START_ROTATION, ease: 'none', duration: 4 },
          0,
        ).to(boxState.current, { lid: 1, ease: 'power2.inOut', duration: 1.3 }, 0.15);

        [0.5, 1.4, 2.3, 3.1].forEach((time, i) => {
          tl.fromTo(`.c${i + 1}`, { opacity: 0, x: i % 2 ? 40 : -40 }, { opacity: 1, x: 0, duration: 0.4 }, time);
        });
      });
    },
    { scope: sectionRef },
  );

  // three.js is loaded separately so it does not delay the first screen
  useEffect(() => {
    let cancelled = false;
    let box;
    let visibility;
    const canvas = canvasRef.current;
    const reduced = prefersReducedMotion();
    if (reduced) boxState.current.lid = 1; // show the box already open

    async function setup() {
      const [{ createGoodnessBox }] = await Promise.all([
        import('../../three/createGoodnessBox.js'),
        // the box paints text onto canvas textures, so the fonts must be ready first
        ...['700 40px Caveat', '700 40px Manrope', '600 40px Manrope'].map((font) =>
          document.fonts.load(font).catch(() => null),
        ),
      ]);
      if (cancelled) return;

      box = createGoodnessBox(canvas, { state: boxState.current, animate: !reduced });

      const food = new Image();
      food.onload = () => {
        if (!cancelled) box.setFood(food, [440, 30, 720, 720]);
      };
      food.src = '/img/nasi.jpg';

      // stop rendering while the box is off screen
      visibility = new IntersectionObserver(([entry]) =>
        entry.isIntersecting ? box.play() : box.pause(),
      );
      visibility.observe(canvas);
    }

    setup().catch((error) => console.warn('3D box unavailable', error));

    return () => {
      cancelled = true;
      visibility?.disconnect();
      box?.dispose();
    };
  }, []);

  return (
    <section ref={sectionRef} id="box">
      <div className="box-pin box-section">
        <h2>
          Meet the <em>Goodness</em> box
        </h2>
        {BOX_CALLOUTS.map((callout, i) => (
          <div key={callout.title} className={`callout c${i + 1}`}>
            <div className="n">{String(i + 1).padStart(2, '0')}</div>
            <h4>{callout.title}</h4>
            <p>{callout.text}</p>
          </div>
        ))}
        <canvas ref={canvasRef} className="box-canvas" role="img" aria-label="3D Goodness Kitchen box" />
        <div className="spin-hint">Scroll to open · spin 360°</div>
      </div>
    </section>
  );
}
