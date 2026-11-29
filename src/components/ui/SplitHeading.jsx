import { Fragment, useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';

// Heading whose words rise one by one. `parts` is a list of strings,
// or { em: 'text' } for emphasised words. React renders the spans, so no innerHTML.
export default function SplitHeading({ parts, className }) {
  const ref = useRef(null);
  const words = parts.flatMap((part) => {
    const isEm = typeof part !== 'string';
    return (isEm ? part.em : part)
      .split(' ')
      .filter(Boolean)
      .map((text) => ({ text, isEm }));
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(ref.current.querySelectorAll('.split-word > span'), {
          yPercent: 110,
          stagger: 0.05,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 82%' },
        });
      });
    },
    { scope: ref },
  );

  return (
    <h2 ref={ref} className={className} aria-label={words.map((w) => w.text).join(' ')}>
      {words.map(({ text, isEm }, i) => (
        <Fragment key={`${text}-${i}`}>
          <span className="line split-word" aria-hidden="true">
            <span>{isEm ? <em>{text}</em> : text}</span>
          </span>{' '}
        </Fragment>
      ))}
    </h2>
  );
}
