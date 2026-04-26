import React, { useState, useEffect } from 'react';
import './Navbar.css';

const PAGES = ['Home', 'About', 'Projects', 'Skills', 'Contact'];

export default function Navbar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navigate = (p) => { setPage(p); setMenuOpen(false); };

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${menuOpen ? ' nav--open' : ''}`}>
      <div className="nav__inner">
        <button className="nav__logo" onClick={() => navigate('Home')}>
          <span className="nav__logo-text">AM</span>
          <span className="nav__logo-dot" />
        </button>

        <nav className="nav__links">
          {PAGES.map((p, i) => (
            <button
              key={p}
              className={`nav__link${page === p ? ' nav__link--active' : ''}`}
              style={{ animationDelay: `${i * 0.06}s` }}
              onClick={() => navigate(p)}
            >
              <span className="nav__link-text">{p}</span>
              {page === p && <span className="nav__link-bar" />}
            </button>
          ))}
        </nav>

        <a href="mailto:alex@morgan.dev" className="nav__cta btn btn-gold">
          <span>Hire Me</span>
        </a>

        <button
          className={`nav__burger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`nav__mobile${menuOpen ? ' nav__mobile--open' : ''}`}>
        {PAGES.map((p, i) => (
          <button
            key={p}
            className={`nav__mobile-link${page === p ? ' active' : ''}`}
            style={{ transitionDelay: menuOpen ? `${i * 0.05}s` : '0s' }}
            onClick={() => navigate(p)}
          >
            <span className="nav__mobile-num">0{i + 1}</span>
            {p}
          </button>
        ))}
      </div>
    </header>
  );
}