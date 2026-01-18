'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Settings } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header-glass">
      <nav className="header-container">
        <div className="header-content">
          {/* Logo */}
          <Link href="/" className="logo-wrapper">
            <span className="logo-text">MyApp</span>
          </Link>

          {/* Hamburger Menu Button */}
          <button
            onClick={toggleMenu}
            className="menu-button"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <div className="menu-icon-wrapper">
              <span className={`menu-line menu-line-1 ${isMenuOpen ? 'active' : ''}`}></span>
              <span className={`menu-line menu-line-2 ${isMenuOpen ? 'active' : ''}`}></span>
              <span className={`menu-line menu-line-3 ${isMenuOpen ? 'active' : ''}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Click-away overlay */}
      {isMenuOpen && (
        <div className="menu-overlay active" onClick={closeMenu}></div>
      )}

      {/* Dropdown Menu */}
      <div className={`menu-dropdown ${isMenuOpen ? 'active' : ''}`}>
        <Link 
          href="/settings" 
          className="menu-item"
          onClick={closeMenu}
        >
          <Settings size={18} />
          <span>Settings</span>
        </Link>
      </div>
    </header>
  );
}
