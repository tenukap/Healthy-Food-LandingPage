import { gsap, useGSAP, MOTION_OK } from '../lib/gsap.js';

// Fades up every [data-reveal] element inside the section as it scrolls into view.
export default function useReveals(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('[data-reveal]', scope.current).forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });
      });
    },
    { scope },
  );
}
