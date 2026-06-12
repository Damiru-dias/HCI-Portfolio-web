import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academic', label: 'Academic' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`} role="banner">
      <div className="nav__inner container">
        <NavLink to="/" className="nav__brand" aria-label="Damiru_Dias home">
          <span className="nav__brand-dot" aria-hidden="true" />
          <span className="nav__brand-text">Damiru</span>
        </NavLink>

        <nav className="nav__links" aria-label="Primary navigation">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav__link${isActive ? ' nav__link--on' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <a href="mailto:23it0468@itum.mrt.ac.lk" className="nav__hire" aria-label="Email Dias">
          Hire Me
        </a>

        <button
          className={`nav__burger${open ? ' open' : ''}`}
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(o => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <nav className="nav__drawer" aria-label="Mobile navigation">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav__drawer-link${isActive ? ' on' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
