/**
 * Container – centers content and constrains width via `.container`.
 */
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";

// Container wrapper component derived from original HTML structure
export default function Container({ className = "", children, ...props }) {
  return (
    <div className={`container ${className}`} {...props}>
      {children}
    </div>
  );
}
