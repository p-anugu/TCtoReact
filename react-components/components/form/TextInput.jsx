import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

/**
 * TextInput – mirrors index.html input examples using .form-group/.input-label/.input-field
 * Props:
 * - label, placeholder, value, defaultValue, onChange
 * - state: 'default' | 'focused' | 'success' | 'error' | 'warning'
 * - disabled
 */
export default function TextInput({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  state = 'default',
  disabled = false,
  id,
  style,
  ...rest
}) {
  const classNames = ["input-field"];
  if (state === 'success') classNames.push('success');
  if (state === 'error') classNames.push('error');
  if (state === 'warning') classNames.push('warning');

  const inlineStyle = { ...style };
  if (state === 'focused') {
    inlineStyle.borderColor = 'var(--primary-turquoise)';
  }

  return (
    <div className="form-group">
      {label && (
        <label className="input-label" htmlFor={id}>{label}</label>
      )}
      <input
        id={id}
        type="text"
        className={classNames.join(' ')}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        disabled={disabled}
        style={inlineStyle}
        aria-invalid={state === 'error' ? true : undefined}
        {...rest}
      />
    </div>
  );
}
