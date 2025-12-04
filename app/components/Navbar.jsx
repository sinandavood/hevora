"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    {
      name: "Services",
      href: "#services",
      dropdown: ["Web Development", "Mobile Apps", "Cloud Solutions", "AI & ML"],
    },
    {
      name: "Solutions",
      href: "#solutions",
      dropdown: ["Enterprise", "Startups", "E-commerce", "SaaS"],
    },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          width: 100%;
          transition: all 0.5s ease;
        }
        
        .navbar-scrolled {
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        
        .navbar-container {
          width: 100%;
          padding: 0 1.5rem;
        }
        
        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          height: 5rem;
        }
        
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          flex-shrink: 0;
        }
        
        .logo-icon-wrapper {
          position: relative;
        }
        
        .logo-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(to bottom right, #eab308, #facc15);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 6px -1px rgba(234, 179, 8, 0.3);
          transition: transform 0.3s ease;
        }
        
        .navbar-logo:hover .logo-icon {
          transform: scale(1.1);
        }
        
        .logo-icon svg {
          width: 1.5rem;
          height: 1.5rem;
          color: #000000;
          stroke: currentColor;
          fill: none;
        }
        
        .logo-text {
          line-height: 1.2;
        }
        
        .logo-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: #ffffff;
          display: block;
        }
        
        .logo-subtitle {
          font-size: 0.75rem;
          color: #eab308;
          font-weight: 600;
          letter-spacing: 0.1em;
        }
        
        .nav-links {
          display: none;
          flex: 1;
          justify-content: center;
          align-items: center;
          gap: 1.5rem;
        }
        
        @media (min-width: 1024px) {
          .nav-links {
            display: flex;
          }
        }
        
        .nav-item {
          position: relative;
        }
        
        .nav-link {
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 500;
          padding: 0.5rem 0.75rem;
          border-radius: 0.375rem;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }
        
        .nav-link:hover {
          color: #ffffff;
        }
        
        .dropdown-icon {
          width: 0.875rem;
          height: 0.875rem;
          margin-left: 0.25rem;
          display: inline-block;
          transition: transform 0.3s ease;
          vertical-align: middle;
        }
        
        .dropdown-icon-open {
          transform: rotate(180deg);
        }
        
        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          margin-top: 0.5rem;
          width: 12rem;
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }
        
        .dropdown-menu-hidden {
          opacity: 0;
          transform: translateX(-50%) translateY(-0.75rem);
          pointer-events: none;
        }
        
        .dropdown-menu-visible {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        
        .dropdown-link {
          display: block;
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.7);
          transition: all 0.3s ease;
          text-decoration: none;
        }
        
        .dropdown-link:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
        }
        
        .navbar-cta {
          display: none;
          align-items: center;
          flex-shrink: 0;
        }
        
        @media (min-width: 1024px) {
          .navbar-cta {
            display: flex;
          }
        }
        
        .mobile-menu-button {
          display: block;
          color: #ffffff;
          font-size: 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
          margin-left: 0.5rem;
          padding: 0.5rem;
        }
        
        @media (min-width: 1024px) {
          .mobile-menu-button {
            display: none;
          }
        }
        
        .mobile-menu {
          background: rgba(0, 0, 0, 0.95);
          backdrop-filter: blur(24px);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.5rem;
        }
        
        @media (min-width: 1024px) {
          .mobile-menu {
            display: none;
          }
        }
        
        .mobile-nav-item {
          margin-bottom: 1rem;
        }
        
        .mobile-nav-link {
          display: block;
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.8);
          transition: color 0.3s ease;
          text-decoration: none;
        }
        
        .mobile-nav-link:hover {
          color: #facc15;
        }
        
        .mobile-dropdown {
          padding-left: 1rem;
          margin-top: 0.5rem;
          border-left: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .mobile-dropdown-link {
          display: block;
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.6);
          margin-bottom: 0.25rem;
          transition: color 0.3s ease;
          text-decoration: none;
        }
        
        .mobile-dropdown-link:hover {
          color: rgba(255, 255, 255, 0.9);
        }
        
        .mobile-menu-divider {
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        @media (min-width: 640px) {
          .navbar-container {
            padding: 0 2rem;
          }
        }
        
        @media (min-width: 1024px) {
          .navbar-container {
            padding: 0 3rem;
          }
        }
      `}</style>
      
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-content">
            <div className="navbar-logo">
              <div className="logo-icon-wrapper">
                <div className="logo-icon">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
              </div>
              <div className="logo-text">
                <span className="logo-title">Hevora</span>
                <span className="logo-subtitle">TECHNOLOGIES</span>
              </div>
            </div>

            <div className="nav-links">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="nav-item"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a href={item.href} className="nav-link">
                    {item.name}
                    {item.dropdown && (
                      <svg
                        className={`dropdown-icon ${activeDropdown === item.name ? 'dropdown-icon-open' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    )}
                  </a>

                  {item.dropdown && (
                    <div className={`dropdown-menu ${activeDropdown === item.name ? 'dropdown-menu-visible' : 'dropdown-menu-hidden'}`}>
                      {item.dropdown.map((sub) => (
                        <a
                          key={sub}
                          href={`#${sub.toLowerCase().replace(/\s+/g, "-")}`}
                          className="dropdown-link"
                        >
                          {sub}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="navbar-cta">
              <button className="btn btn-primary btn-small">
                Get Started
                <svg className="btn-icon btn-icon-arrow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-button"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-menu">
            {navItems.map((item) => (
              <div key={item.name} className="mobile-nav-item">
                <a href={item.href} className="mobile-nav-link">
                  {item.name}
                </a>
                {item.dropdown && (
                  <div className="mobile-dropdown">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub}
                        href={`#${sub.toLowerCase().replace(/\s+/g, "-")}`}
                        className="mobile-dropdown-link"
                      >
                        {sub}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="mobile-menu-divider">
              <button className="btn btn-primary btn-full">
                Get Started
                <svg className="btn-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}