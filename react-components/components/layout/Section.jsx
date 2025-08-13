/**
 * Section – semantic wrapper with vertical spacing via `.section`.
 * Combine with Container for consistent page layout.
 */
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";

// Section wrapper component derived from original HTML structure
export default function Section({ id, className = "", children, ...props }) {
  return (
    <section id={id} className={`section ${className}`} {...props}>
      {children}
    </section>
  );
}
