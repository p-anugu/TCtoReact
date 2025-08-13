import React from 'react';

export default function AnimationDocs() {
  return (
    <div className="component-showcase">
      <h2 className="component-title">Design Tokens</h2>
      <p className="component-description">Comprehensive documentation of design tokens including animation guidelines, spacing system, and elevation patterns.</p>

      {/* Animation & Transition Guidelines */}
      <div className="docs-section">
        <h3 className="docs-title">Animation & Transition Guidelines</h3>
        <div className="docs-content">
          <div className="animation-principles">
            <div className="principle-card">
              <h4 className="principle-title">Duration Standards</h4>
              <div className="token-list">
                <div className="token-item"><code className="token-name">--duration-fast</code><span className="token-value">150ms</span><span className="token-usage">Micro-interactions (hover, focus)</span></div>
                <div className="token-item"><code className="token-name">--duration-normal</code><span className="token-value">300ms</span><span className="token-usage">Standard transitions (buttons, cards)</span></div>
                <div className="token-item"><code className="token-name">--duration-slow</code><span className="token-value">500ms</span><span className="token-usage">Complex animations (modals, drawers)</span></div>
              </div>
            </div>

            <div className="principle-card">
              <h4 className="principle-title">Easing Functions</h4>
              <div className="token-list">
                <div className="token-item"><code className="token-name">--ease-out</code><span className="token-value">cubic-bezier(0.4, 0, 0.2, 1)</span><span className="token-usage">Entering animations</span></div>
                <div className="token-item"><code className="token-name">--ease-in</code><span className="token-value">cubic-bezier(0.25, 0.1, 0.25, 1)</span><span className="token-usage">Exiting animations</span></div>
                <div className="token-item"><code className="token-name">--ease-in-out</code><span className="token-value">cubic-bezier(0.4, 0, 0.6, 1)</span><span className="token-usage">Continuous animations</span></div>
              </div>
            </div>

            <div className="principle-card">
              <h4 className="principle-title">Animation Examples</h4>
              <div className="animation-examples">
                <div className="animation-demo" onClick={() => window.playAnimation && window.playAnimation('fadeIn')}>
                  <div className="demo-box fade-in-demo">Fade In</div>
                  <span className="demo-label">Fade In (300ms ease-out)</span>
                </div>
                <div className="animation-demo" onClick={() => window.playAnimation && window.playAnimation('slideUp')}>
                  <div className="demo-box slide-up-demo">Slide Up</div>
                  <span className="demo-label">Slide Up (500ms ease-out)</span>
                </div>
                <div className="animation-demo" onClick={() => window.playAnimation && window.playAnimation('scale')}>
                  <div className="demo-box scale-demo">Scale</div>
                  <span className="demo-label">Scale (150ms ease-in-out)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacing System Documentation */}
      <div className="docs-section">
        <h3 className="docs-title">Spacing System</h3>
        <div className="docs-content">
          <div className="spacing-documentation">
            <div className="spacing-scale">
              <h4 className="spacing-title">Base Scale (8px system)</h4>
              <div className="spacing-grid">
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 4, height: 4 }}></div><code>--space-0</code><span>0px</span></div>
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 4, height: 4 }}></div><code>--space-1</code><span>4px</span></div>
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 8, height: 8 }}></div><code>--space-2</code><span>8px</span></div>
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 12, height: 12 }}></div><code>--space-3</code><span>12px</span></div>
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 16, height: 16 }}></div><code>--space-4</code><span>16px</span></div>
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 20, height: 20 }}></div><code>--space-5</code><span>20px</span></div>
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 24, height: 24 }}></div><code>--space-6</code><span>24px</span></div>
                <div className="spacing-item"><div className="spacing-visual" style={{ width: 32, height: 32 }}></div><code>--space-8</code><span>32px</span></div>
              </div>
            </div>

            <div className="spacing-usage">
              <h4 className="spacing-title">Usage Guidelines</h4>
              <div className="usage-examples">
                <div className="usage-example">
                  <div className="example-visual">
                    <div className="layout-example">
                      <div className="layout-item">Component</div>
                      <div className="layout-spacing">space-4 (16px)</div>
                      <div className="layout-item">Component</div>
                    </div>
                  </div>
                  <div className="example-description"><strong>Component Spacing:</strong> Use space-4 (16px) between related components</div>
                </div>
                <div className="usage-example">
                  <div className="example-visual">
                    <div className="section-example">
                      <div className="section-item">Section</div>
                      <div className="section-spacing">space-8 (32px)</div>
                      <div className="section-item">Section</div>
                    </div>
                  </div>
                  <div className="example-description"><strong>Section Spacing:</strong> Use space-8 (32px) between major sections</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elevation/Depth System */}
      <div className="docs-section">
        <h3 className="docs-title">Elevation & Depth System</h3>
        <div className="docs-content">
          <div className="elevation-system">
            <div className="elevation-levels">
              <div className="elevation-card" style={{ boxShadow: 'none' }}><div className="elevation-content"><code>--shadow-none</code><span className="elevation-usage">Flat elements (inputs, disabled states)</span></div></div>
              <div className="elevation-card" style={{ boxShadow: 'var(--shadow-sm)' }}><div className="elevation-content"><code>--shadow-sm</code><span className="elevation-usage">Cards, buttons (level 1)</span></div></div>
              <div className="elevation-card" style={{ boxShadow: 'var(--shadow-md)' }}><div className="elevation-content"><code>--shadow-md</code><span className="elevation-usage">Hover states, active elements (level 2)</span></div></div>
              <div className="elevation-card" style={{ boxShadow: 'var(--shadow-lg)' }}><div className="elevation-content"><code>--shadow-lg</code><span className="elevation-usage">Dropdowns, tooltips (level 3)</span></div></div>
              <div className="elevation-card" style={{ boxShadow: 'var(--shadow-xl)' }}><div className="elevation-content"><code>--shadow-xl</code><span className="elevation-usage">Modals, overlays (level 4)</span></div></div>
            </div>
            <div className="z-index-system">
              <h4 className="z-index-title">Z-Index Hierarchy</h4>
              <div className="z-index-list">
                <div className="z-index-item"><code>z-index: 1</code><span>Sticky headers, fixed navigation</span></div>
                <div className="z-index-item"><code>z-index: 10</code><span>Dropdowns, tooltips</span></div>
                <div className="z-index-item"><code>z-index: 100</code><span>Modals, overlays</span></div>
                <div className="z-index-item"><code>z-index: 1000</code><span>Critical system messages</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Focus Management */}
      <div className="docs-section">
        <h3 className="docs-title">Focus Management</h3>
        <div className="docs-content">
          <div className="focus-documentation">
            <div className="focus-styles">
              <h4 className="focus-title">Focus Indicators</h4>
              <div className="focus-examples">
                <button className="btn btn-primary focus-demo" tabIndex={0}>Primary Button</button>
                <input type="text" className="form-control focus-demo" placeholder="Input field" tabIndex={0} />
                <a href="#" className="link focus-demo" tabIndex={0}>Text Link</a>
                <div className="card focus-demo" tabIndex={0}><p>Focusable Card</p></div>
              </div>
              <p className="focus-note"><strong>Focus Standard:</strong> 3px solid outline with brand color and sufficient contrast</p>
            </div>

            <div className="keyboard-nav">
              <h4 className="keyboard-title">Keyboard Navigation Patterns</h4>
              <div className="keyboard-patterns">
                <div className="pattern-item"><kbd>Tab</kbd><span>Move focus forward</span></div>
                <div className="pattern-item"><kbd>Shift + Tab</kbd><span>Move focus backward</span></div>
                <div className="pattern-item"><kbd>Enter</kbd><span>Activate buttons, links</span></div>
                <div className="pattern-item"><kbd>Space</kbd><span>Activate buttons, checkboxes</span></div>
                <div className="pattern-item"><kbd>Escape</kbd><span>Close modals, dropdowns</span></div>
                <div className="pattern-item"><kbd>Arrow Keys</kbd><span>Navigate lists, menus</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


