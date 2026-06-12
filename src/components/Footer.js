import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <p className="footer__logo">Damiru Dias</p>
        <nav className="footer__links" aria-label="Footer navigation">
          {[['/', 'Home'], ['/about', 'About'], ['/academic', 'Academic'], ['/projects', 'Projects'], ['/contact', 'Contact']].map(([to, label]) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
        </nav>
        <p className="footer__copy">
          © {new Date().getFullYear()}  · Damiru Dias ·
        </p>
      </div>
    </footer>
  );
}
