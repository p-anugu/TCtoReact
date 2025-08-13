/**
 * Navbar – derived from original index.html. Mobile drawer class names are prefixed with `tc-`
 * to avoid collisions with global `.mobile-drawer` styles from components.css. Keyboard: Alt+1..9, Esc.
 */
import React, { useState, useEffect } from "react";
import "../styles/design-tokens.css";
import "../styles/base.css";

// Navigation bar strictly derived from index.html and base.css
export default function Navbar() {
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navigationItems = [
    { id: "brand", label: "Brand" },
    { id: "colors", label: "Colors" },
    { id: "typography", label: "Typography" },
    { id: "components", label: "Components" },
    { id: "forms", label: "Forms" },
    { id: "data-display", label: "Data Display" },
    { id: "dashboard", label: "Dashboard" },
    { id: "user-management", label: "User Management" },
    { id: "interactive", label: "Interactive" },
    { id: "feedback", label: "Feedback" },
    { id: "responsive", label: "Responsive" },
    { id: "advanced", label: "Advanced" },
    { id: "utility", label: "Utility" },
    { id: "state-management", label: "State Management" },
    { id: "documentation", label: "Documentation" }
  ];

  // Handle section navigation
  const navigateToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
      console.log("Navigation", `Navigated to ${sectionId} section`);
    }
  };

  // Handle mobile drawer toggle
  const toggleMobileDrawer = () => {
    setIsMobileDrawerOpen(!isMobileDrawerOpen);
    console.log("Navigation", `Mobile drawer ${!isMobileDrawerOpen ? "opened" : "closed"}`);
  };

  const closeMobileDrawer = () => {
    setIsMobileDrawerOpen(false);
    console.log("Navigation", "Mobile drawer closed");
  };

  // Keyboard navigation (Alt + number)
  useEffect(() => {
    const handleKeyboardNavigation = (event) => {
      if (event.altKey && event.key >= "1" && event.key <= "9") {
        event.preventDefault();
        const sectionIndex = parseInt(event.key) - 1;
        if (navigationItems[sectionIndex]) {
          navigateToSection(navigationItems[sectionIndex].id);
        }
      }

      if (event.key === "Escape" && isMobileDrawerOpen) {
        closeMobileDrawer();
      }
    };

    document.addEventListener("keydown", handleKeyboardNavigation);
    return () => document.removeEventListener("keydown", handleKeyboardNavigation);
  }, [isMobileDrawerOpen]);

  // Update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = navigationItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navigationItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="navbar">
        <a href="#" className="navbar-brand">
          <div className="logo-mark">TC</div>
          ThriveCart Design System
        </a>
        
        {/* Desktop Navigation */}
        <ul className="navbar-nav">
          {navigationItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="tc-mobile-menu-btn"
          onClick={toggleMobileDrawer}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileDrawerOpen}
        >
          <span className={`tc-hamburger ${isMobileDrawerOpen ? "active" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      {isMobileDrawerOpen && (
        <div
          className="tc-mobile-drawer-overlay"
          onClick={closeMobileDrawer}
        />
      )}

      {/* Mobile Drawer */}
      <div className={`tc-mobile-drawer ${isMobileDrawerOpen ? "show" : ""}`}>
        <div className="tc-mobile-drawer-header">
          <div className="logo-mark">TC</div>
          <span>ThriveCart Design System</span>
          <button
            className="tc-mobile-drawer-close"
            onClick={closeMobileDrawer}
            aria-label="Close mobile menu"
          >
            ×
          </button>
        </div>
        
        <ul className="tc-mobile-nav">
          {navigationItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToSection(item.id);
                  closeMobileDrawer();
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Additional CSS for mobile drawer */}
      <style>{`
        .tc-mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }

        .tc-hamburger {
          display: flex;
          flex-direction: column;
          width: 24px;
          height: 18px;
          justify-content: space-between;
        }

        .tc-hamburger span {
          width: 100%;
          height: 2px;
          background: var(--primary-deep-blue);
          transition: all 0.3s ease;
        }

        .tc-hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
        .tc-hamburger.active span:nth-child(2) { opacity: 0; }
        .tc-hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(7px, -6px); }

        .tc-mobile-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 40;
        }

        .tc-mobile-drawer {
          position: fixed;
          top: 0;
          right: -300px;
          left: auto;
          width: 300px;
          height: 100vh;
          background: var(--neutral-white);
          box-shadow: var(--shadow-lg);
          z-index: 50;
          transition: right 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .tc-mobile-drawer.show { right: 0; }

        .tc-mobile-drawer-header {
          display: flex;
          align-items: center;
          padding: var(--space-4);
          border-bottom: 1px solid var(--neutral-grey-light);
          gap: var(--space-3);
        }

        .tc-mobile-drawer-close {
          margin-left: auto;
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: var(--neutral-grey-dark);
        }

        .tc-mobile-nav { list-style: none; padding: var(--space-4); margin: 0; flex: 1; overflow-y: auto; }
        .tc-mobile-nav li { margin-bottom: var(--space-2); }
        .tc-mobile-nav a {
          display: block;
          padding: var(--space-3);
          color: var(--neutral-grey-dark);
          text-decoration: none;
          border-radius: var(--radius-md);
          transition: background-color 0.2s ease;
        }
        .tc-mobile-nav a:hover, .tc-mobile-nav a.active { background: var(--primary-light-turquoise); color: var(--primary-deep-blue); }

        .navbar-nav a.active { color: var(--primary-turquoise); font-weight: var(--font-bold); }

        @media (max-width: 768px) {
          .tc-mobile-menu-btn { display: block; }
          .navbar-nav { display: none; }
        }
      `}</style>
    </>
  );
}
