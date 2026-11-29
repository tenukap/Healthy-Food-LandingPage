import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap.js';

// Card that tilts in 3D under the mouse.
export default function TiltCard({ className, children }) {
  const ref = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const el = ref.current;
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 800, duration: 0.5, overwrite: 'auto' });
      };
      const leave = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.7, overwrite: 'auto' });
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      return () => {
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseleave', leave);
      };
    });
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
