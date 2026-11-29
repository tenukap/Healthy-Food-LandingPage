import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import useReveals from '../../hooks/useReveals.js';
import SplitHeading from '../ui/SplitHeading.jsx';
import TiltCard from '../ui/TiltCard.jsx';
import { BenefitIcon } from '../ui/Icons.jsx';
import { BENEFITS } from '../../data/content.js';

export default function Health() {
  const ref = useRef(null);
  useReveals(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        // the wrapper handles the entrance and the card handles the hover tilt
        gsap.from('.card-enter', {
          y: 80,
          rotateX: -25,
          transformPerspective: 800,
          opacity: 0,
          stagger: 0.12,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.cards', start: 'top 80%' },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="health" id="health">
      <div className="health-head">
        <div>
          <div className="label">The goodness inside</div>
          <SplitHeading className="section-title" parts={['Why it’s', { em: 'better' }, 'for you.']} />
        </div>
        <p data-reveal>Healthy shouldn’t mean boring. Here’s what goes into every box, and what stays out.</p>
      </div>
      <div className="cards">
        {BENEFITS.map((benefit) => (
          <div key={benefit.title} className="card-enter">
            <TiltCard className="card">
              <div className="ico">
                <BenefitIcon name={benefit.icon} />
              </div>
              <h4>{benefit.title}</h4>
              <p>{benefit.text}</p>
            </TiltCard>
          </div>
        ))}
      </div>
      <p className="disclaimer">
        Draft copy for the demo — health claims to be confirmed with The Goodness Kitchen before launch.
      </p>
    </section>
  );
}
