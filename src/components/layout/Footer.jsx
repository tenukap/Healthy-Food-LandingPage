import { INSTAGRAM_URL } from '../../data/content.js';
import BrandLogo from './BrandLogo.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="foot-grid">
        <div>
          <div className="brand">
            <BrandLogo tagline="A Goodness Group brand" />
          </div>
          <div className="big">
            Good Food. Good Mood.
            <br />
            Goodness.
          </div>
          <div className="factory">🌱 The Goodness Factory · Internships for hotel school students</div>
        </div>
        <div>
          <h5>Explore</h5>
          <ul>
            <li><a href="#about">Our story</a></li>
            <li><a href="#process">How we cook</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#order">Order</a></li>
          </ul>
        </div>
        <div>
          <h5>Order</h5>
          <ul>
            <li>077 188 1206</li>
            <li>070 443 3888</li>
            <li>DM to order</li>
            <li>PickMe Food</li>
          </ul>
        </div>
        <div>
          <h5>Follow</h5>
          <ul>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                @t.goodness.kitchen
              </a>
            </li>
            <li>Good Market Lanka</li>
            <li>thegoodness.lk</li>
          </ul>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 The Goodness Group</span>
        <span>Demo concept by Renegade</span>
      </div>
    </footer>
  );
}
