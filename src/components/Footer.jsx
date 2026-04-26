import React from 'react';
import './Footer.css';

export default function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__name">Alex Morgan</span>
        <span className="footer__copy">© {new Date().getFullYear()} · Built with React</span>
        <button className="footer__contact btn" onClick={() => setPage('Contact')}>
          Get in touch →
        </button>
      </div>
    </footer>
  );
}
