import React, { useEffect, useState, useCallback } from 'react';

export default function MobileDrawer() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && open) close();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, close]);

  return (
    <div className="responsive-demo-container">
      <div className="mobile-frame">
        <div className="mobile-header">
          <button className={`mobile-menu-btn${open ? ' active' : ''}`} onClick={toggle} aria-label="Open navigation menu">
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
          <h1 className="mobile-title">ThriveCart</h1>
          <div className="mobile-actions">
            <button className="mobile-action-btn" aria-label="Search">🔍</button>
            <button className="mobile-action-btn" aria-label="User profile">👤</button>
          </div>
        </div>

        <div className="mobile-content">
          <h2>Main Content Area</h2>
          <p>This demonstrates how the drawer navigation works on mobile devices. Tap the menu button to open the drawer.</p>
          <div className="demo-cards">
            <div className="demo-card">
              <h3>Feature 1</h3>
              <p>Mobile-optimized card content</p>
            </div>
            <div className="demo-card">
              <h3>Feature 2</h3>
              <p>Touch-friendly interactions</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`mobile-drawer-overlay${open ? ' show' : ''}`} onClick={close} />

      <div className={`mobile-drawer${open ? ' show' : ''}`} role="dialog" aria-modal="true" aria-label="Navigation Drawer">
        <div className="drawer-header">
          <div className="drawer-user">
            <div className="drawer-avatar">👤</div>
            <div className="drawer-user-info">
              <div className="drawer-user-name">John Smith</div>
              <div className="drawer-user-email">john@example.com</div>
            </div>
          </div>
          <button className="drawer-close" onClick={close} aria-label="Close navigation">×</button>
        </div>

        <nav className="drawer-nav">
          <a href="#" className="drawer-nav-item active">
            <span className="drawer-nav-icon">🏠</span>
            <span className="drawer-nav-text">Dashboard</span>
          </a>
          <a href="#" className="drawer-nav-item">
            <span className="drawer-nav-icon">📊</span>
            <span className="drawer-nav-text">Analytics</span>
          </a>
          <a href="#" className="drawer-nav-item">
            <span className="drawer-nav-icon">🛒</span>
            <span className="drawer-nav-text">Products</span>
          </a>
          <a href="#" className="drawer-nav-item">
            <span className="drawer-nav-icon">👥</span>
            <span className="drawer-nav-text">Customers</span>
          </a>
          <a href="#" className="drawer-nav-item">
            <span className="drawer-nav-icon">💳</span>
            <span className="drawer-nav-text">Orders</span>
          </a>
          <a href="#" className="drawer-nav-item">
            <span className="drawer-nav-icon">⚙️</span>
            <span className="drawer-nav-text">Settings</span>
          </a>
        </nav>

        <div className="drawer-footer">
          <a href="#" className="drawer-footer-link">Help Center</a>
          <a href="#" className="drawer-footer-link">Sign Out</a>
        </div>
      </div>
    </div>
  );
}


