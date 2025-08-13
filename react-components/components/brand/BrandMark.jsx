/**
 * BrandMark – circular brand mark (e.g., "TC"). Derived from `.logo-mark` styles.
 * Props:
 * - letters: displayed letters (default "TC")
 * - size: one of sm|md|lg|xl to scale the mark
 * - className/style: override or extend styling
 * Tweak sizes in `sizeStyle` or via CSS (.logo-mark) for global changes.
 */
import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function BrandMark({ letters = "TC", size = "md", className = "", style, ...props }) {
  const sizeStyle = (() => {
    switch (size) {
      case "sm":
        return { width: 24, height: 24, fontSize: "12px" };
      case "lg":
        return { width: 40, height: 40, fontSize: "18px" };
      case "xl":
        return { width: 56, height: 56, fontSize: "22px" };
      default:
        return {}; // default comes from CSS (32px)
    }
  })();

  const combinedStyle = { ...sizeStyle, ...style };

  return (
    <div className={`logo-mark ${className}`.trim()} style={combinedStyle} {...props}>
      {letters}
    </div>
  );
}
