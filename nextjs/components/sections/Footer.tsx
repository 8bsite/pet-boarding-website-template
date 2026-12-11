import type { CSSProperties } from 'react';

/** footer: black footer: links, address, phone, email, a one-line note, copyright with the Design: 8B credit, and a large wordmark */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-grid">
        <nav className="ft-nav" aria-label="Footer">
          <ul className="m-text">
            <li>
              <a className="m-link" href="#rooms">Rooms</a>
            </li>
            <li>
              <a className="m-link" href="#day">A day at Sill</a>
            </li>
            <li>
              <a className="m-link" href="#courtyard">The courtyard</a>
            </li>
            <li>
              <a className="m-link" href="#visit">First visit</a>
            </li>
            <li>
              <a className="m-link" href="#contact">Book a stay</a>
            </li>
          </ul>
        </nav>
        <address className="ft-contact m-text">
          <span>Example Street 1, 3500 AA Utrecht</span>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+31300000000">+31 30 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@sill.example">hello@sill.example</a>
        </address>
        <div className="ft-note">
          <p className="m-text">A boarding house for cats only. Twelve rooms, four sitters, one courtyard.</p>
          <p className="m-text-4">© 2026 Sill · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        </div>
      </div>
      <div className="ft-mark" data-8b-motion="peek">
        <p className="m-text-2 ft-word" aria-hidden="true" style={{ '--len': "4" } as CSSProperties}>Sill</p>
        {" "}
        <svg className="m-curl ft-curl" viewBox="0 0 200 300" aria-hidden="true" data-8b-motion="curl">
          <path pathLength="1" d="M100 296 C58 236 38 158 90 110 C140 64 200 92 190 140 C181 184 121 186 115 146 C110 116 150 104 158 130" />
        </svg>
      </div>
    </footer>
  );
}
