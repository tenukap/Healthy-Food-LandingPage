import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { MARQUEE_ITEMS } from '../../data/content.js';

export default function Marquee() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        gsap.to('.marquee-track', { xPercent: -50, repeat: -1, duration: 22, ease: 'none' });
      });
    },
    { scope: ref },
  );

  // the list is rendered twice so the loop has no visible seam
  return (
    <div ref={ref} className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) =>
          MARQUEE_ITEMS.map((item) => (
            <span key={`${copy}-${item}`} aria-hidden={copy === 1}>
              {item}
            </span>
          )),
        )}
      </div>
    </div>
  );
}
