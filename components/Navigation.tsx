'use client';

import Link from 'next/link';

export function Navigation() {
  return (
    <nav>
      <Link href="/" className="nav-logo">
        <span>&gt;</span>HACK-CODE
      </Link>
      <ul className="nav-links">
        <li>
          <a href="/about">About</a>
        </li>
        
        <li>
          <a href="/rules">Rules</a>
        </li>
        {/* <li>
          <a href="/gallery">Gallery</a>
        </li> */}
        <li>
          <a href="/workshops">Workshops</a>
        </li>
        <li>
          <a href="/sponsors">Sponsors</a>
        </li>
        <li>
          <a href="/faq">FAQ</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
      <a href="#register" className="nav-cta">
        Register Now
      </a>
    </nav>
  );
}
