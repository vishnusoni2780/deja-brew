import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Story", href: "#story" },
  { label: "Co-Working", href: "#workspace" },
  { label: "Menu", href: "/menu" },
  { label: "Visit", href: "#visit" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="/" className="logo">
        <img src={logo} alt="DéjàBreww Logo" className="logo-icon" />

        <span className="logo-text" >
          Deja Breww
        </span>
      </a>

      <div className="nav-links hide-mobile">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="nav-link"
          >
            {item.label}
          </a>
        ))}

        <a
          href="/reservation"
          className="btn-primary btn-small"
        >
          Reserve
        </a>
      </div>

      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href="/reservation"
            className="btn-primary"
            onClick={() => setMenuOpen(false)}
          >
            Reserve
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
