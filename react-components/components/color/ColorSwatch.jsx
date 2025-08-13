/**
 * ColorSwatch – derived from original color tiles in index.html.
 * Props:
 * - label: display name (e.g., "Deep Blue")
 * - varName: CSS variable string (e.g., "--primary-deep-blue")
 * - description: small helper text under hex
 * - invert: whether to force light text on dark background
 */
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function ColorSwatch({ label, varName, description, invert = false }) {
  const background = `var(${varName})`;

  const copyHex = async () => {
    try {
      const value = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
      await navigator.clipboard.writeText(value);
      if (window.showToast) window.showToast('success', 'Copied!', `${label} (${value}) copied to clipboard`);
    } catch (e) {
      if (window.showToast) window.showToast('error', 'Copy Failed', `Could not copy ${label}`);
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "var(--space-6)",
        background,
        borderRadius: "var(--radius-lg)",
        color: invert ? 'var(--neutral-white)' : undefined,
      }}
    >
      <h3 style={{ marginBottom: "var(--space-2)" }}>{label}</h3>
      <p style={{ opacity: 0.8 }}>{getComputedStyle(document.documentElement).getPropertyValue(varName).trim()}</p>
      {description && (
        <p style={{ marginTop: "var(--space-2)", fontSize: "var(--text-sm)", opacity: invert ? 0.9 : 1 }}>
          {description}
        </p>
      )}
      <button
        onClick={copyHex}
        style={{
          marginTop: 'var(--space-3)',
          padding: '6px 10px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid rgba(0,0,0,0.1)',
          cursor: 'pointer'
        }}
      >
        Copy
      </button>
    </div>
  );
}
