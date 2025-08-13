/**
 * BrandValues – 3-tile values grid from the Brand section.
 * Props: values [{ emoji, title, description }], className.
 * Tweak colors/spacing via design tokens; customize tiles by passing `values`.
 */
import React from "react";
import { Grid } from "../layout";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function BrandValues({ values = defaultValues, className = "", ...props }) {
  return (
    <Grid cols={3} className={className} {...props}>
      {values.map((v, idx) => (
        <div
          key={idx}
          style={{
            textAlign: "center",
            padding: "var(--space-6)",
            background: "var(--primary-light-turquoise)",
            borderRadius: "var(--radius-lg)",
          }}
        >
          <div style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-3)" }}>{v.emoji}</div>
          <h3 style={{ color: "var(--primary-deep-blue)", marginBottom: "var(--space-2)" }}>{v.title}</h3>
          <p style={{ color: "var(--neutral-grey-medium)" }}>{v.description}</p>
        </div>
      ))}
    </Grid>
  );
}

const defaultValues = [
  { emoji: "🎯", title: "Simplicity", description: "Clean, intuitive interfaces that just work" },
  { emoji: "⭐", title: "Quality", description: "Premium experiences that exceed expectations" },
  { emoji: "📈", title: "Results", description: "Driving measurable success for our users" },
];
