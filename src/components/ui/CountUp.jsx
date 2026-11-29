import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';

// Counts from 0 when scrolled into view. The real value is what React renders.
export default function CountUp({ to }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = ref.current;
        const counter = { value: 0 };
        el.textContent = '0';
        gsap.to(counter, {
          value: to,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => {
            el.textContent = Math.round(counter.value);
          },
        });
        return () => {
          el.textContent = to;
        };
      });
    },
    { dependencies: [to] },
  );

  return <b ref={ref}>{to}</b>;
}
