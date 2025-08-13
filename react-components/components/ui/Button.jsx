import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

const VARIANT_CLASS = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  ghost: "btn btn-ghost",
};

const SIZE_STYLE = {
  sm: { padding: "var(--space-2) var(--space-4)", fontSize: "var(--text-sm)" },
  md: {},
  lg: { padding: "var(--space-4) var(--space-8)", fontSize: "var(--text-lg)" },
};

export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  onClick,
  className = "",
  style,
  leftIcon,
  rightIcon,
  children,
  ...props
}) {
  const classes = `${VARIANT_CLASS[variant] || VARIANT_CLASS.primary} ${className}`.trim();
  const mergedStyle = { ...SIZE_STYLE[size], ...style };

  return (
    <button
      type="button"
      className={classes}
      style={mergedStyle}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {leftIcon && <span style={{ marginRight: '8px', display: 'inline-flex' }}>{leftIcon}</span>}
      {loading ? 'Loading…' : children}
      {rightIcon && <span style={{ marginLeft: '8px', display: 'inline-flex' }}>{rightIcon}</span>}
    </button>
  );
}
