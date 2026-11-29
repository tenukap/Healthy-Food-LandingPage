import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import useReveals from '../../hooks/useReveals.js';
import SplitHeading from '../ui/SplitHeading.jsx';
import MagneticLink from '../ui/MagneticLink.jsx';
import { WhatsAppIcon } from '../ui/Icons.jsx';
import { WHATSAPP_URL, PHONE_URL, PICKME_URL } from '../../data/content.js';

export default function OrderCta() {
  const ref = useRef(null);
  useReveals(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.cta-bg',
          { scale: 1.25, rotate: 3 },
          {
            scale: 1,
            rotate: 0,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="cta" id="order">
      <div className="cta-bg">
        <img src="/img/nasi.jpg" alt="" loading="lazy" />
      </div>
      <div className="cta-inner">
        <SplitHeading parts={['Hungry? Taste the', { em: 'goodness.' }]} />
        <p data-reveal>
          Message us on WhatsApp, call, or order through PickMe Food. Fresh from our wok to your door.
        </p>
        <div className="cta-actions" data-reveal>
          <MagneticLink className="btn btn-leaf" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Order on WhatsApp
          </MagneticLink>
          <MagneticLink className="btn btn-ghost" href={PHONE_URL}>
            Call 077 188 1206
          </MagneticLink>
          <MagneticLink className="btn btn-ghost" href={PICKME_URL}>
            Order on PickMe Food
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
