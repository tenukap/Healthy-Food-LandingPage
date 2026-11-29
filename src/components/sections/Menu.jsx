import { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap.js';
import { DISHES, MORE_DISHES } from '../../data/content.js';

export default function Menu() {
  const ref = useRef(null);

  // vertical scrolling moves the dish row sideways while the section is pinned
  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref.current);
      mm.add(MOTION_OK, () => {
        const track = ref.current.querySelector('.menu-track');
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const range = () => ({
          trigger: ref.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        });
        gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { ...range(), scrub: 1, pin: '.menu-pin' } });
        gsap.fromTo('.dish-zoom', { scale: 1.3 }, { scale: 1.05, ease: 'none', scrollTrigger: { ...range(), scrub: true } });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="menu" id="menu">
      <div className="menu-pin">
        <div className="menu-head">
          <div>
            <div className="label">Signature menu</div>
            <h2 className="section-title">
              Pick your <em>goodness.</em>
            </h2>
          </div>
        </div>
        <div className="menu-track">
          {DISHES.map((dish) => (
            <article key={dish.name} className="dish">
              <div className="dish-img">
                <div className="dish-zoom">
                  <img src={dish.image} alt={dish.name} loading="lazy" />
                </div>
                <span className="chip">{dish.tag}</span>
              </div>
              <div className="dish-body">
                <div>
                  <h4>{dish.name}</h4>
                  <p>{dish.text}</p>
                </div>
                <a className="add" href="#order" aria-label={`Order ${dish.name}`}>
                  +
                </a>
              </div>
            </article>
          ))}
          <div className="dish more">
            <h4>And there’s more goodness.</h4>
            <ul>
              {MORE_DISHES.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <a href="#order" className="btn btn-leaf more-cta">
              Full menu on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
