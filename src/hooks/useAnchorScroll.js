import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/gsap.js';

// One delegated listener gives every in-page link a smooth scroll.
export default function useAnchorScroll() {
  useEffect(() => {
    function onClick(event) {
      const link = event.target.closest('a[href^="#"]');
      const id = link?.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
