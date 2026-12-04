import React from "react";
import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./header.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="portfolio-header">
      <nav className="portfolio-nav">
        <a href="#home" className="portfolio-logo">
          Ompal Singh
        </a>

        <button
          type="button"
          className="portfolio-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`portfolio-nav-content ${menuOpen ? "open" : ""}`}>
          <ul className="portfolio-nav-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="portfolio-contact-btn"
            onClick={() => setMenuOpen(false)}
          >
            Let's Connect <span>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}