import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import useReveals from '../../hooks/useReveals.js';
import SplitHeading from '../ui/SplitHeading.jsx';
import CountUp from '../ui/CountUp.jsx';
import { STATS } from '../../data/content.js';

export default function About() {
  const ref = useRef(null);
  useReveals(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        const enter = () => ({ trigger: '.about-media', start: 'top 75%' });
        gsap.to('.reveal-cover', { scaleY: 0, duration: 1.3, ease: 'expo.inOut', scrollTrigger: enter() });
        gsap.fromTo(
          '.about-media img',
          { scale: 1.3, rotate: -4 },
          { scale: 1, rotate: 0, duration: 1.8, ease: 'expo.out', scrollTrigger: enter() },
        );
        gsap.to('.about-media img', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        gsap.to('.leaf-deco', {
          rotate: 60,
          y: 160,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="about" id="about">
      <svg className="leaf-deco" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
        <path d="M50 5C20 25 10 60 50 95 90 60 80 25 50 5z" />
      </svg>
      <div className="about-grid">
        <div>
          <div className="label">Why we exist</div>
          <SplitHeading parts={['Takeaway that’s', { em: 'good' }, 'for you, not just good.']} />
          <p className="lead" data-reveal>
            The Goodness Kitchen started with a simple question: why does fast food have to feel heavy? We kept the
            flavours Sri Lanka loves — kottu, fried rice, nasi goreng, wok noodles — and changed how they’re made.
            Better oil, fresher vegetables, smaller batches, and a lot of love.
          </p>
          <div className="about-stats">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat">
                <CountUp to={stat.value} />
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="about-media">
          <div className="reveal-cover" />
          <img src="/img/ingr.jpg" alt="Fresh ingredients and rice bran oil" loading="lazy" />
          <div className="badge">
            <b>fresh, every day</b>
          </div>
        </div>
      </div>
    </section>
  );
}
