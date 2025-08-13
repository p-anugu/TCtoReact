/**
 * SectionHeader – title + subtitle block styled by `.section-header`.
 */
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";

// SectionHeader component derived from original HTML structure
export default function SectionHeader({ title, subtitle, className = "", ...props }) {
  return (
    <div className={`section-header ${className}`} {...props}>
      {title && <h2 className="section-title">{title}</h2>}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
