import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { NAV_LINKS } from '../../data/content.js';
import BrandLogo from './BrandLogo.jsx';
import MagneticLink from '../ui/MagneticLink.jsx';

export default function Nav({ introReady }) {
  const ref = useRef(null);

  useGSAP(() => {
    const update = (self) => ref.current.classList.toggle('scrolled', self.scroll() > 80);
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update, refreshPriority: -1 });
  });

  useGSAP(
    () => {
      if (!introReady) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current, { y: -40, opacity: 0, duration: 0.8, delay: 1.2 });
      });
    },
    { dependencies: [introReady] },
  );

  return (
    <nav ref={ref} id="nav">
      <a href="#top" className="brand">
        <BrandLogo tagline="Good food · Good mood" />
      </a>
      <div className="nav-links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <MagneticLink href="#order" className="btn btn-leaf">
        Order now
      </MagneticLink>
    </nav>
  );
}
