import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import MagneticLink from '../ui/MagneticLink.jsx';
import { ArrowIcon } from '../ui/Icons.jsx';

export default function Hero({ introReady }) {
  const ref = useRef(null);

  // scroll parallax
  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        const scrollTrigger = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.hero-media', { yPercent: 25, ease: 'none', scrollTrigger: { ...scrollTrigger } });
        gsap.to('.hero-content', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { ...scrollTrigger } });
      });
    },
    { scope: ref },
  );

  // intro, timed to the loader lifting away
  useGSAP(
    () => {
      if (!introReady) return;
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        gsap
          .timeline()
          .to('.hero-media img', { scale: 1.08, duration: 2.2, ease: 'expo.out' }, 0.3)
          .from('h1 .line > span', { yPercent: 115, stagger: 0.1, duration: 1.1, ease: 'expo.out' }, 0.5)
          .from('.eyebrow, .hero-intro', { y: 30, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out' }, 1);
      });
    },
    { scope: ref, dependencies: [introReady] },
  );

  return (
    <header ref={ref} className="hero" id="top">
      <div className="hero-media">
        <img src="/img/hero.jpg" alt="Steaming prawn stir-fry in a kraft takeaway box" fetchPriority="high" />
      </div>
      <div className="scroll-cue" aria-hidden="true">
        Scroll <i />
      </div>
      <div className="hero-content">
        <div className="eyebrow">made with love, in Colombo</div>
        <h1>
          <span className="line"><span>Good Food.</span></span>
          <span className="line"><span>Good <em>Mood.</em></span></span>
          <span className="line"><span>Goodness.</span></span>
        </h1>
        <div className="hero-row">
          <p className="hero-intro">
            Wok-fresh rice, kottu and noodles cooked in healthy rice bran oil, packed hot and delivered to your door.
          </p>
          <div className="hero-ctas hero-intro">
            <MagneticLink href="#order" className="btn btn-leaf">
              Order on WhatsApp <ArrowIcon />
            </MagneticLink>
            <MagneticLink href="#menu" className="btn btn-ghost">
              See the menu
            </MagneticLink>
          </div>
        </div>
      </div>
    </header>
  );
}
