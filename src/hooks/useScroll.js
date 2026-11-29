import { useEffect, useRef } from 'react';

/**
 * Calls `onScroll(scrollY)` at most once per animation frame.
 * The callback runs outside React rendering, so scroll-linked
 * animations can update styles directly without re-rendering.
 */
export function useScroll(onScroll) {
  const cb = useRef(onScroll);
  cb.current = onScroll;

  useEffect(() => {
    let frame = 0;
    const handle = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        cb.current(window.scrollY);
      });
    };
    handle();
    window.addEventListener('scroll', handle, { passive: true });
    return () => {
      window.removeEventListener('scroll', handle);
      cancelAnimationFrame(frame);
    };
  }, []);
}

/** Id of the section currently in the middle of the screen. */
export function useActiveSection(ids, onChange) {
  const cb = useRef(onChange);
  cb.current = onChange;
  const key = ids.join(',');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && cb.current(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    key.split(',').forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [key]);
}
