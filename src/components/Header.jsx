import { useState } from 'react';
import { navLinks } from '../data/content.js';
import { useCart } from '../context/CartContext.jsx';
import { useActiveSection, useScroll } from '../hooks/useScroll.js';
import { BagIcon, MenuIcon, SearchIcon } from './Icons.jsx';

const sectionIds = ['home', 'about', 'menu', 'contact'];
const linkFor = { home: '#home', about: '#about', menu: '#menu', contact: '#contact' };

export default function Header() {
  const { count, bump } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  // Frosted background once the page moves; highlight the section in view.
  useScroll((y) => setScrolled(y > 20));
  useActiveSection(sectionIds, (id) => setActive(linkFor[id]));

  return (
    <header className={`reveal${scrolled ? ' scrolled' : ''}`} style={{ animationDelay: '.05s' }}>
      <a href="#home" className="logo">
        Salad
      </a>
      <nav>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className={active === l.href ? 'active' : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="icons">
        <button aria-label="Search">
          <SearchIcon />
        </button>
        <button aria-label={`Cart, ${count} items`}>
          <BagIcon />
          <span className={`badge${bump ? ' bump' : ''}`}>{count > 0 ? count : null}</span>
        </button>
        <button className="menu-btn" aria-label="Menu">
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}
