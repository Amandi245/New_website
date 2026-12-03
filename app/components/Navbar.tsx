'use client';

import { useEffect, useRef, useState } from 'react';

const links = [
  ['About Us', 'about'],
  ['Services', 'services'],
  ['Project', 'portfolio'],
  ['FAQ', 'faq'],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header
      className="nav"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
        Oxaley
      </a>
      <button
        ref={menuButton}
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="navigation-links"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <div className={`nav-content${menuOpen ? ' is-open' : ''}`} id="navigation-links">
        <nav aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="contact" href="#contact" onClick={() => setMenuOpen(false)}>
          CONTACT US <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}
