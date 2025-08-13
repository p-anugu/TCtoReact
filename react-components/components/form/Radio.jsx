import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function Radio({ label, name, checked, disabled, onChange, id }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
      <input
        id={id}
        type="radio"
        name={name}
        checked={checked}
        onChange={e => onChange?.(e.target.checked)}
        disabled={disabled}
      />
      <span style={disabled ? { color: 'var(--neutral-grey-medium)' } : undefined}>{label}</span>
    </label>
  );
}
