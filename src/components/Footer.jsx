import { contact } from '../data/content.js';
import { socials } from './Icons.jsx';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="fcols">
        <div>
          <h4>Address</h4>
          <ul className="addr">
            <li>
              {contact.address[0]}
              <br />
              {contact.address[1]}
            </li>
            <li>{contact.phone}</li>
            <li>{contact.email}</li>
          </ul>
        </div>
        <div>
          <h4>Opening hours</h4>
          <ul>
            {contact.hours.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Social Media</h4>
          <div className="social">
            {socials.map((s) => (
              <a key={s.label} href="#" aria-label={s.label}>
                <svg viewBox="0 0 24 24">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="fbottom">
        <span className="copy">© 2025 Designed by uiuxzaid</span>
        <a href="#">Terms of Use</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Cookie Settings/ Do Not Sell My Personal Information</a>
      </div>
    </footer>
  );
}
