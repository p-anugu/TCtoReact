/**
 * Grid / GridCol / Flex – helpers matching base grid/flex utilities.
 * Grid: cols 1..4, gap via prop (defaults to token). Flex: direction/align/justify.
 */
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";

// Grid system components derived from original CSS classes
export default function Grid({ 
  cols = 1, 
  className = "", 
  children, 
  gap = "var(--space-6)",
  ...props 
}) {
  const gridClass = `grid grid-cols-${cols}`;
  
  return (
    <div 
      className={`${gridClass} ${className}`} 
      style={{ gap, ...props.style }}
      {...props}
    >
      {children}
    </div>
  );
}

// Individual grid column components for more explicit control
export function GridCol({ className = "", children, ...props }) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

// Flex container component
export function Flex({ 
  direction = "row", 
  align = "center", 
  justify = "center",
  className = "", 
  children, 
  ...props 
}) {
  const flexClasses = [
    "flex",
    direction === "column" ? "flex-col" : "",
    align === "center" ? "items-center" : "",
    justify === "between" ? "justify-between" : justify === "center" ? "justify-center" : "",
    className
  ].filter(Boolean).join(" ");

  return (
    <div className={flexClasses} {...props}>
      {children}
    </div>
  );
}
