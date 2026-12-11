'use client';

import { Fragment, useEffect, useRef, useState, type MouseEvent } from 'react';

const BAR_LINKS = [
  { href: '#rooms', label: 'Rooms' },
  { href: '#day', label: 'A day' },
  { href: '#courtyard', label: 'Courtyard' },
  { href: '#visit', label: 'First visit' },
  { href: '#faq', label: 'Questions' }
];

const MENU_LINKS = [
  { href: '#rooms', label: 'Rooms', className: 'm-surface' },
  { href: '#day', label: 'A day', className: 'm-surface-3' },
  { href: '#courtyard', label: 'Courtyard', className: 'm-surface-7' },
  { href: '#visit', label: 'First visit', className: 'm-surface-4' },
  { href: '#faq', label: 'Questions', className: 'm-surface-2' },
  { href: '#contact', label: 'Book a stay', className: 'm-surface-8' }
];

/** navigation: black top bar: wordmark, five section links, Book a stay button; hides on scroll down; phone menu overlay of colour panels */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Hide the bar while scrolling down, show it again on scrolling up.
  useEffect(() => {
    let last = window.scrollY, run = 0;
    const onScroll = () => {
      const y = window.scrollY, d = y - last;
      last = y;
      if (y < 90) { setHidden(false); run = 0; return; }
      if (d === 0) return;
      if (Math.sign(d) !== Math.sign(run)) run = 0;
      run += d;
      if (run > 30) setHidden(true);
      else if (run < -30) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth wheel scrolling stops under the open menu; focus moves in on open and back to the toggle on a close by button or Escape.
  const refocus = useRef(false);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) {
      window.motionKit?.wheel?.stop();
      menu.current?.querySelector<HTMLElement>('a')?.focus();
    } else {
      window.motionKit?.wheel?.start();
      if (refocus.current) toggle.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { refocus.current = true; setOpen(false); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const shut = (focusToggle: boolean) => { refocus.current = focusToggle; setOpen(false); };
  const onMenuClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest('a')) shut(false);
  };

  return (
    <header id="nav" className="nav" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      <div className="nav__bar">
        <a className="nav__brand" href="#opening">Sill</a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          {BAR_LINKS.map((link, i) => (
            <Fragment key={link.href}>
              {i > 0 ? " " : null}
              <a className="m-link" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </nav>
        {" "}
        <a className="m-btn-2 nav__book" href="#contact">
          <span className="m-btn-2__label">Book a stay</span>
        </a>
        {" "}
        <button className="m-iconbtn nav__toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => { refocus.current = false; setOpen(true); }}>
          <span className="m-iconbtn__icon" aria-hidden="true" />
          <span className="u-sr">Open menu</span>
        </button>
      </div>
      <div className="nav__menu" id="menu" hidden={!open} ref={menu} onClick={onMenuClick}>
        <button className="m-iconbtn nav__close" type="button" onClick={() => shut(true)}>
          <span className="m-iconbtn__icon" aria-hidden="true" />
          <span className="u-sr">Close menu</span>
        </button>
        {" "}
        <nav aria-label="Menu">
          <ul>
            {MENU_LINKS.map(link => (
              <li key={link.href}>
                <a className={link.className} href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
