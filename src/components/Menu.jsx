import { useEffect, useRef, useState } from 'react';
import { menuBlurb, menuItems, menuTabs } from '../data/content.js';
import { useCart } from '../context/CartContext.jsx';
import { BagIcon } from './Icons.jsx';
import Reveal from './Reveal.jsx';

const FIRST_PAGE = 4;

function MenuCard({ item }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const onAdd = () => {
    add(1);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1200);
  };

  // New cards mount with the "pop" animation; cards that stay visible keep their key and don't replay it.
  return (
    <article className="card pop">
      <div className="bowl">
        <img src={item.img} alt={item.name} loading="lazy" />
      </div>
      <div className="row">
        <h3>{item.name}</h3>
        <span className="rate">★ {item.rate.toFixed(1)}</span>
      </div>
      <p>{menuBlurb}</p>
      <div className="row">
        <span className="cost">${item.price}</span>
        <button className={`add${added ? ' done' : ''}`} onClick={onAdd}>
          <BagIcon />
          <span>{added ? 'Added' : 'Add to cart'}</span>
        </button>
      </div>
    </article>
  );
}

export default function Menu() {
  const [cat, setCat] = useState('all');
  const [expanded, setExpanded] = useState(false);

  const matching = menuItems.filter((m) => cat === 'all' || m.cat.includes(cat));
  const visible = cat === 'all' && !expanded ? matching.slice(0, FIRST_PAGE) : matching;

  return (
    <section className="menu" id="menu">
      <Reveal as="h2">
        Our <em>Popular</em> Menu
      </Reveal>
      <Reveal as="p" className="sub" delay={80}>
        Discover our best-selling salads, crafted with the freshest ingredients and balanced flavors to keep you
        healthy and satisfied.
      </Reveal>
      <Reveal className="tabs" role="tablist" delay={160}>
        {menuTabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={cat === t.id}
            className={cat === t.id ? 'on' : undefined}
            onClick={() => setCat(t.id)}
          >
            {t.label}
          </button>
        ))}
      </Reveal>

      <div className="grid">
        {visible.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {cat === 'all' && (
        <button className="btn-dark" onClick={() => setExpanded((e) => !e)}>
          {expanded ? 'Show Less' : 'Explore More'}
        </button>
      )}
    </section>
  );
}
