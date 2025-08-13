/**
 * BrandLogo – composes BrandMark + text. Mirrors `.brand-logo` spacing/typography.
 * Props: text, mark, markSize, className, style.
 * Prefer CSS overrides on `.brand-logo` / `.logo-mark` for spacing/scale tweaks.
 *
 * Usage:
 *   <BrandLogo mark="TC" markSize="lg" text="ThriveCart" />
 *   <BrandValues values={[{ emoji: "⚡", title: "Speed", description: "Fast delivery" }]} />
 */
import React from "react";
import BrandMark from "./BrandMark";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function BrandLogo({
  text = "ThriveCart",
  mark = "TC",
  markSize = "md",
  className = "",
  style,
  ...props
}) {
  return (
    <div className={`brand-logo ${className}`.trim()} style={style} {...props}>
      <BrandMark letters={mark} size={markSize} />
      {text}
    </div>
  );
}
