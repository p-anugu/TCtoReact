import React from 'react';

// DocsSection
// Lightweight wrapper to render a titled documentation block with body content.
// Mirrors patterns used in the original Documentation section.
export default function DocsSection({ title, subtitle, children }) {
  return (
    <div className="docs-section">
      {title && <h3 className="docs-title">{title}</h3>}
      {subtitle && <p className="docs-subtitle">{subtitle}</p>}
      <div className="docs-content">
        {children}
      </div>
    </div>
  );
}


