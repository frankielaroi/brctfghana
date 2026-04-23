'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav>
      <Link href="/" className="nav-logo">
        <span>&gt;</span>HACK-CODE
      </Link>
      
      <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
        {isOpen ? '✕' : '☰'}
      </button>

      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li>
          <a href="/about" onClick={() => setIsOpen(false)}>About</a>
        </li>
        
        <li>
          <a href="/rules" onClick={() => setIsOpen(false)}>Rules</a>
        </li>
        {/* <li>
          <a href="/gallery" onClick={() => setIsOpen(false)}>Gallery</a>
        </li> */}
        <li>
          <a href="/workshops" onClick={() => setIsOpen(false)}>Workshops</a>
        </li>
        <li>
          <a href="/sponsors" onClick={() => setIsOpen(false)}>Sponsors</a>
        </li>
        <li>
          <a href="/faq" onClick={() => setIsOpen(false)}>FAQ</a>
        </li>
        <li>
          <a href="/contact" onClick={() => setIsOpen(false)}>Contact</a>
        </li>
      </ul>
      <a href="#register" className="nav-cta">
        Register Now
      </a>
    </nav>
  );
}
