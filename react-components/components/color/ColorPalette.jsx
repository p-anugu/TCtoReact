import React from "react";
import ColorSwatch from "./ColorSwatch";
import { Grid } from "../layout";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function ColorPalette() {
  return (
    <>
      <section>
        <h3 className="component-title">Primary Colors</h3>
        <p className="component-description">The foundation of our brand identity and primary UI elements.</p>
        <Grid cols={3}>
          <ColorSwatch label="Deep Blue" varName="--primary-deep-blue" description="Primary text, headers, and key UI elements" invert />
          <ColorSwatch label="Turquoise" varName="--primary-turquoise" description="Primary actions, links, and highlights" invert />
          <ColorSwatch label="Light Turquoise" varName="--primary-light-turquoise" description="Backgrounds, hover states, and subtle accents" />
        </Grid>
      </section>

      <section style={{ marginTop: 'var(--space-8)' }}>
        <h3 className="component-title">Accent Colors</h3>
        <p className="component-description">Additional colors for highlights and contextual accents.</p>
        <Grid cols={4}>
          <ColorSwatch label="Orange" varName="--accent-orange" />
          <ColorSwatch label="Yellow" varName="--accent-yellow" />
          <ColorSwatch label="Purple" varName="--accent-purple" />
          <ColorSwatch label="Pink" varName="--accent-pink" />
        </Grid>
      </section>

      <section style={{ marginTop: 'var(--space-8)' }}>
        <h3 className="component-title">Semantic Colors</h3>
        <p className="component-description">Standard colors for success, warning, error, and info states.</p>
        <Grid cols={4}>
          <ColorSwatch label="Success" varName="--success" />
          <ColorSwatch label="Warning" varName="--warning" />
          <ColorSwatch label="Error" varName="--error" />
          <ColorSwatch label="Info" varName="--info" />
        </Grid>
      </section>
    </>
  );
}
