import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { PROCESS_STEPS } from '../../data/content.js';

export default function Process() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        const steps = gsap.utils.toArray('.step', ref.current);
        const bars = gsap.utils.toArray('.progress b', ref.current);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.process-pin', start: 'top top', end: '+=2400', scrub: 1, pin: true },
        });
        tl.fromTo('.process-media img', { scale: 1.35, xPercent: 6 }, { scale: 1, xPercent: 0, ease: 'none', duration: 3 }, 0);
        steps.forEach((step, i) => {
          tl.fromTo(step, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.35 }, i)
            .to(bars[i], { scaleX: 1, duration: 0.9, ease: 'none' }, i);
          if (i < steps.length - 1) tl.to(step, { opacity: 0, y: -50, duration: 0.3 }, i + 0.7);
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="process" id="process">
      <div className="process-pin">
        <div className="process-media">
          <img src="/img/wok.jpg" alt="Chef tossing fried rice in a flaming wok" loading="lazy" />
        </div>
        <div className="process-inner">
          <div className="label">How we make it</div>
          <h2 className="section-title">
            From market <em>to</em> your box.
          </h2>
          <div className="steps">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.title} className="step">
                <div className="num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
          <div className="progress" aria-hidden="true">
            {PROCESS_STEPS.map((step) => (
              <i key={step.title}>
                <b />
              </i>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
