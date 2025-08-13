import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";

export default function FontWeights() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <p style={{ fontWeight: 'var(--font-regular)', fontSize: 'var(--text-lg)' }}>
        Regular (400) - Default body text and general content
      </p>
      <p style={{ fontWeight: 'var(--font-medium)', fontSize: 'var(--text-lg)' }}>
        Medium (500) - Labels, buttons, and emphasized text
      </p>
      <p style={{ fontWeight: 'var(--font-bold)', fontSize: 'var(--text-lg)' }}>
        Bold (700) - Headers, important text, and strong emphasis
      </p>
    </div>
  );
}
