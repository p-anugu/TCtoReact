import React from 'react';

export default function Dividers() {
  return (
    <div className="dividers-demo" style={{ display: 'grid', gap: 'var(--space-6)' }}>
      <section className="divider-section">
        <h3>Basic Dividers</h3>
        <div className="divider-examples">
          <div className="divider-example">
            <p>Content above the divider</p>
            <div className="divider"></div>
            <p>Content below the divider</p>
          </div>
          <div className="divider-example">
            <p>Thick divider example</p>
            <div className="divider divider-thick"></div>
            <p>More content here</p>
          </div>
          <div className="divider-example">
            <p>Dashed divider style</p>
            <div className="divider divider-dashed"></div>
            <p>Content continues</p>
          </div>
          <div className="divider-example">
            <p>Dotted divider pattern</p>
            <div className="divider divider-dotted"></div>
            <p>Final content section</p>
          </div>
        </div>
      </section>

      <section className="divider-section">
        <h3>Text Dividers</h3>
        <div className="divider-examples">
          <div className="divider-example">
            <p>Section one content</p>
            <div className="divider divider-text"><span>OR</span></div>
            <p>Section two content</p>
          </div>
          <div className="divider-example">
            <p>Previous section</p>
            <div className="divider divider-text"><span>FEATURES</span></div>
            <p>Features section content</p>
          </div>
          <div className="divider-example">
            <p>Product details</p>
            <div className="divider divider-text divider-icon"><span>⭐ PREMIUM ⭐</span></div>
            <p>Premium features</p>
          </div>
        </div>
      </section>

      <section className="divider-section">
        <h3>Gradient & Styled Dividers</h3>
        <div className="divider-examples">
          <div className="divider-example">
            <p>Content with gradient separator</p>
            <div className="divider divider-gradient"></div>
            <p>More content below</p>
          </div>
          <div className="divider-example">
            <p>Shadow divider example</p>
            <div className="divider divider-shadow"></div>
            <p>Content with shadow separation</p>
          </div>
          <div className="divider-example">
            <p>Decorative divider style</p>
            <div className="divider divider-decorative"><span>❋</span></div>
            <p>Elegant content separation</p>
          </div>
        </div>
      </section>

      <section className="divider-section">
        <h3>Vertical Dividers</h3>
        <div className="vertical-divider-examples">
          <div className="content-block">
            <h4>Column One</h4>
            <p>First column content with details and information.</p>
          </div>
          <div className="divider divider-vertical"></div>
          <div className="content-block">
            <h4>Column Two</h4>
            <p>Second column content separated by vertical divider.</p>
          </div>
          <div className="divider divider-vertical divider-thick"></div>
          <div className="content-block">
            <h4>Column Three</h4>
            <p>Third column with thick vertical separator.</p>
          </div>
        </div>
      </section>
    </div>
  );
}


