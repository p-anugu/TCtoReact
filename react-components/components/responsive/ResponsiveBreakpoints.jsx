import React from 'react';

export default function ResponsiveBreakpoints() {
  return (
    <div className="breakpoints-demo">
      <div className="breakpoint-card">
        <h3 className="breakpoint-title">Mobile</h3>
        <div className="breakpoint-range">0px - 767px</div>
        <div className="breakpoint-features">
          <div className="feature-item">Single column layouts</div>
          <div className="feature-item">Touch-optimized controls</div>
          <div className="feature-item">Bottom navigation</div>
          <div className="feature-item">Card-based content</div>
        </div>
      </div>

      <div className="breakpoint-card">
        <h3 className="breakpoint-title">Tablet</h3>
        <div className="breakpoint-range">768px - 1023px</div>
        <div className="breakpoint-features">
          <div className="feature-item">Two-column layouts</div>
          <div className="feature-item">Horizontal scrolling tables</div>
          <div className="feature-item">Side navigation drawer</div>
          <div className="feature-item">Adaptive grid systems</div>
        </div>
      </div>

      <div className="breakpoint-card">
        <h3 className="breakpoint-title">Desktop</h3>
        <div className="breakpoint-range">1024px+</div>
        <div className="breakpoint-features">
          <div className="feature-item">Multi-column layouts</div>
          <div className="feature-item">Full data tables</div>
          <div className="feature-item">Sidebar navigation</div>
          <div className="feature-item">Hover interactions</div>
        </div>
      </div>
    </div>
  );
}


