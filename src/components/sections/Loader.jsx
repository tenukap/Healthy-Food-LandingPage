import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap.js';

export default function Loader({ onReveal, onDone }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline({ onComplete: onDone })
        .from('.l-title span', { yPercent: 110, stagger: 0.12, duration: 0.9, ease: 'expo.out' })
        .to('.l-bar i', { width: '100%', duration: 1.1, ease: 'power2.inOut' }, '-=.5')
        .add(onReveal)
        .to(ref.current, { yPercent: -100, duration: 1, ease: 'expo.inOut' });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="loader" aria-hidden="true">
      <div className="l-script">something</div>
      <div className="l-title">
        <span>Good</span> <span>is</span> <span>cooking</span>
      </div>
      <div className="l-bar">
        <i />
      </div>
    </div>
  );
}
