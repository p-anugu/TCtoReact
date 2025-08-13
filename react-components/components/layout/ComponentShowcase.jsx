/**
 * ComponentShowcase – demo wrapper with title/description matching original section blocks.
 */
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";

// ComponentShowcase wrapper component derived from original HTML structure
export default function ComponentShowcase({ 
  title, 
  description, 
  className = "", 
  children, 
  ...props 
}) {
  return (
    <div className={`component-showcase ${className}`} {...props}>
      {title && <h2 className="component-title">{title}</h2>}
      {description && <p className="component-description">{description}</p>}
      {children}
    </div>
  );
}
