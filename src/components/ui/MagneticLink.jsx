import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap.js';

// A link that leans towards the mouse. Touch and reduced-motion users get a normal link.
export default function MagneticLink({ className = '', children, ...props }) {
  const ref = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const el = ref.current;
      const move = (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.25,
          y: (e.clientY - r.top - r.height / 2) * 0.35,
          duration: 0.4,
          overwrite: 'auto',
        });
      };
      const leave = () =>
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)', overwrite: 'auto' });
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      return () => {
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseleave', leave);
      };
    });
  });

  return (
    <a ref={ref} className={`magnetic ${className}`} {...props}>
      {children}
    </a>
  );
}
