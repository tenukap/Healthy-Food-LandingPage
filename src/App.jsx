import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger, prefersReducedMotion } from './lib/gsap.js';
import useAnchorScroll from './hooks/useAnchorScroll.js';
import Loader from './components/sections/Loader.jsx';
import Nav from './components/layout/Nav.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollProgress from './components/ui/ScrollProgress.jsx';
import Hero from './components/sections/Hero.jsx';
import Marquee from './components/sections/Marquee.jsx';
import BoxShowcase from './components/sections/BoxShowcase.jsx';
import About from './components/sections/About.jsx';
import Process from './components/sections/Process.jsx';
import Health from './components/sections/Health.jsx';
import Menu from './components/sections/Menu.jsx';
import OrderCta from './components/sections/OrderCta.jsx';

export default function App() {
  const [showLoader, setShowLoader] = useState(() => !prefersReducedMotion());
  // becomes true as the loader starts to lift, which starts the hero and nav intro
  const [introReady, setIntroReady] = useState(() => !showLoader);
  const startIntro = useCallback(() => setIntroReady(true), []);
  const hideLoader = useCallback(() => setShowLoader(false), []);
  useAnchorScroll();

  // web fonts change text height, so measure the scroll positions again once they load
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <div className="grain" />
      <div className="demo-flag">Concept demo by Renegade · not the official Goodness Kitchen website</div>
      {showLoader && <Loader onReveal={startIntro} onDone={hideLoader} />}
      <ScrollProgress />
      <Nav introReady={introReady} />
      <main>
        {/* Keep this order: pinned sections must create their scroll triggers top to bottom */}
        <Hero introReady={introReady} />
        <Marquee />
        <BoxShowcase />
        <About />
        <Process />
        <Health />
        <Menu />
        <OrderCta />
      </main>
      <Footer />
    </>
  );
}
