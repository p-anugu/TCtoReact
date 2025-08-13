import React, { useEffect, useRef, useState } from 'react';

export default function AccessibilityDocs() {
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [accessibleOpen, setAccessibleOpen] = useState(false);
  const accessibleRef = useRef(null);

  // Expose window methods so the docs buttons work as in index.html
  useEffect(() => {
    window.showShortcutsModal = () => setShortcutsOpen(true);
    window.closeShortcutsModal = () => setShortcutsOpen(false);
    window.openAccessibleModal = () => setAccessibleOpen(true);
    window.closeAccessibleModal = () => setAccessibleOpen(false);
    return () => {
      delete window.showShortcutsModal;
      delete window.closeShortcutsModal;
      delete window.openAccessibleModal;
      delete window.closeAccessibleModal;
    };
  }, []);

  // Minimal focus trap for the accessible modal demo
  useEffect(() => {
    if (!accessibleOpen) return;
    const container = accessibleRef.current;
    if (!container) return;
    const focusable = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first && first.focus();
    function onKeyDown(e) {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      if (e.key === 'Escape') setAccessibleOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [accessibleOpen]);

  return (
    <div>
      {/* Documentation & Governance → Accessibility Standards (verbatim structure) */}
      <div className="component-showcase">
        <h2 className="component-title">Accessibility Standards</h2>
        <p className="component-description">WCAG 2.1 AA compliance guidelines, ARIA patterns, and inclusive design practices.</p>

        {/* Screen Reader Utilities & ARIA Patterns */}
        <div className="docs-section">
          <h3 className="docs-title">Screen Reader Utilities & ARIA Patterns</h3>
          <div className="docs-content">
            <div className="aria-documentation">
              <div className="aria-section">
                <h4 className="aria-title">Essential ARIA Attributes</h4>
                <div className="aria-examples">
                  <div className="aria-example">
                    <div className="example-code"><code>&lt;button aria-label="Close dialog"&gt;×&lt;/button&gt;</code></div>
                    <div className="example-description">Use <code>aria-label</code> for buttons with only icons</div>
                  </div>
                  <div className="aria-example">
                    <div className="example-code"><code>&lt;div role="alert" aria-live="polite"&gt;Success message&lt;/div&gt;</code></div>
                    <div className="example-description">Use <code>aria-live</code> for dynamic content updates</div>
                  </div>
                  <div className="aria-example">
                    <div className="example-code"><code>&lt;button aria-expanded="false" aria-controls="menu"&gt;Menu&lt;/button&gt;</code></div>
                    <div className="example-description">Use <code>aria-expanded</code> for collapsible content</div>
                  </div>
                </div>
              </div>

              <div className="aria-section">
                <h4 className="aria-title">Screen Reader Classes</h4>
                <div className="sr-utilities">
                  <div className="utility-item">
                    <code>.sr-only</code>
                    <span>Content visible only to screen readers</span>
                    <div className="utility-example">
                      <span className="sr-only">This text is hidden visually but read by screen readers</span>
                      <button>Delete <span className="sr-only">user John Smith</span></button>
                    </div>
                  </div>
                  <div className="utility-item">
                    <code>.sr-skip</code>
                    <span>Skip links for keyboard navigation</span>
                    <div className="utility-example">
                      <a href="#main-content" className="sr-skip">Skip to main content</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="aria-section">
                <h4 className="aria-title">Common ARIA Patterns</h4>
                <div className="pattern-examples">
                  <div className="pattern-demo">
                    <h5>Modal Dialog</h5>
                    <div className="code-example">
                      <pre><code>{`<div role="dialog" aria-labelledby="dialog-title" aria-modal="true">
  <h2 id="dialog-title">Confirm Action</h2>
  <p>Are you sure you want to delete this item?</p>
  <button>Cancel</button>
  <button>Delete</button>
</div>`}</code></pre>
                    </div>
                  </div>
                  <div className="pattern-demo">
                    <h5>Navigation Menu</h5>
                    <div className="code-example">
                      <pre><code>{`<nav role="navigation" aria-label="Main navigation">
  <ul role="menubar">
    <li role="menuitem"><a href="/">Home</a></li>
    <li role="menuitem" aria-haspopup="true">
      <a href="/products">Products</a>
    </li>
  </ul>
</nav>`}</code></pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Color Contrast & WCAG Compliance */}
        <div className="docs-section">
          <h3 className="docs-title">Color Contrast & WCAG Compliance</h3>
          <div className="docs-content">
            <div className="contrast-documentation">
              <div className="contrast-standards">
                <h4 className="contrast-title">WCAG 2.1 AA Standards</h4>
                <div className="standard-grid">
                  <div className="standard-item"><div className="standard-ratio">4.5:1</div><div className="standard-text">Normal text minimum</div></div>
                  <div className="standard-item"><div className="standard-ratio">3:1</div><div className="standard-text">Large text minimum</div></div>
                  <div className="standard-item"><div className="standard-ratio">7:1</div><div className="standard-text">AAA enhanced (recommended)</div></div>
                </div>
              </div>

              <div className="contrast-examples">
                <h4 className="contrast-title">Brand Color Compliance</h4>
                <div className="color-contrast-grid">
                  <div className="contrast-example pass">
                    <div className="contrast-demo" style={{ background: 'var(--primary-deep-blue)', color: 'white' }}>
                      <span>Deep Blue on White</span>
                      <div className="contrast-ratio">✅ 8.2:1</div>
                    </div>
                  </div>
                  <div className="contrast-example pass">
                    <div className="contrast-demo" style={{ background: 'var(--primary-turquoise)', color: 'white' }}>
                      <span>Turquoise on White</span>
                      <div className="contrast-ratio">✅ 5.1:1</div>
                    </div>
                  </div>
                  <div className="contrast-example warning">
                    <div className="contrast-demo" style={{ background: 'var(--primary-light-turquoise)', color: 'var(--primary-deep-blue)' }}>
                      <span>Light Turquoise Background</span>
                      <div className="contrast-ratio">⚠️ 3.8:1</div>
                    </div>
                  </div>
                  <div className="contrast-example pass">
                    <div className="contrast-demo" style={{ background: 'var(--neutral-grey-dark)', color: 'white' }}>
                      <span>Dark Grey on White</span>
                      <div className="contrast-ratio">✅ 12.6:1</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contrast-tools">
                <h4 className="tools-title">Testing Tools</h4>
                <div className="tool-list">
                  <div className="tool-item"><strong>WebAIM Contrast Checker</strong><span>Online tool for checking color combinations</span></div>
                  <div className="tool-item"><strong>Colour Contrast Analyser</strong><span>Desktop application for detailed analysis</span></div>
                  <div className="tool-item"><strong>Browser DevTools</strong><span>Built-in accessibility auditing</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="docs-section">
          <h3 className="docs-title">Keyboard Shortcuts & Power User Features</h3>
          <div className="docs-content">
            <div className="shortcuts-documentation">
              <div className="global-shortcuts">
                <h4 className="shortcuts-title">Global Shortcuts</h4>
                <div className="shortcuts-grid">
                  <div className="shortcut-item">
                    <div className="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>/</kbd></div>
                    <div className="shortcut-description">Show keyboard shortcuts help</div>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>K</kbd></div>
                    <div className="shortcut-description">Open command palette</div>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys"><kbd>Alt</kbd> + <kbd>1-9</kbd></div>
                    <div className="shortcut-description">Navigate to sections</div>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys"><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd></div>
                    <div className="shortcut-description">Open preferences</div>
                  </div>
                </div>
              </div>

              <div className="contextual-shortcuts">
                <h4 className="shortcuts-title">Contextual Shortcuts</h4>
                <div className="context-groups">
                  <div className="context-group">
                    <h5>Tables & Lists</h5>
                    <div className="shortcut-subgrid">
                      <div className="shortcut-item"><kbd>J</kbd> / <kbd>K</kbd><span>Navigate up/down</span></div>
                      <div className="shortcut-item"><kbd>Space</kbd><span>Select/deselect item</span></div>
                      <div className="shortcut-item"><kbd>Ctrl</kbd> + <kbd>A</kbd><span>Select all</span></div>
                    </div>
                  </div>
                  <div className="context-group">
                    <h5>Forms & Editing</h5>
                    <div className="shortcut-subgrid">
                      <div className="shortcut-item"><kbd>Ctrl</kbd> + <kbd>Enter</kbd><span>Submit form</span></div>
                      <div className="shortcut-item"><kbd>Escape</kbd><span>Cancel editing</span></div>
                      <div className="shortcut-item"><kbd>Ctrl</kbd> + <kbd>S</kbd><span>Save changes</span></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="shortcut-help">
                <h4 className="help-title">Keyboard Shortcuts Help Modal</h4>
                <button className="btn btn-primary" onClick={() => window.showShortcutsModal && window.showShortcutsModal()}>
                  Show Shortcuts Help <kbd>Ctrl + /</kbd>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Focus Trap Patterns */}
        <div className="docs-section">
          <h3 className="docs-title">Focus Trap Patterns</h3>
          <div className="docs-content">
            <div className="focus-trap-documentation">
              <div className="trap-explanation">
                <h4 className="trap-title">Modal Accessibility Pattern</h4>
                <p className="trap-description">
                  Focus traps ensure keyboard users stay within modal dialogs and cannot accidentally navigate to background content.
                </p>
              </div>

              <div className="trap-demo">
                <h4 className="demo-title">Interactive Demo</h4>
                <button className="btn btn-primary" onClick={() => window.openAccessibleModal && window.openAccessibleModal()}>
                  Open Accessible Modal
                </button>
                <p className="demo-instructions">
                  Try navigating with Tab/Shift+Tab when the modal is open. Focus will be trapped within the modal.
                </p>
              </div>

              <div className="trap-implementation">
                <h4 className="implementation-title">Implementation Example</h4>
                <div className="code-example">
                  <pre><code>{`// Focus trap implementation
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    }
  });
}`}</code></pre>
                </div>
              </div>

              <div className="trap-checklist">
                <h4 className="checklist-title">Accessibility Checklist</h4>
                <div className="checklist-items">
                  <div className="checklist-item"><input type="checkbox" defaultChecked disabled /><span>Focus moves to modal when opened</span></div>
                  <div className="checklist-item"><input type="checkbox" defaultChecked disabled /><span>Tab cycles through modal elements only</span></div>
                  <div className="checklist-item"><input type="checkbox" defaultChecked disabled /><span>Escape key closes modal</span></div>
                  <div className="checklist-item"><input type="checkbox" defaultChecked disabled /><span>Focus returns to trigger element</span></div>
                  <div className="checklist-item"><input type="checkbox" defaultChecked disabled /><span>Background content is inert</span></div>
                  <div className="checklist-item"><input type="checkbox" defaultChecked disabled /><span>Modal has proper ARIA attributes</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Modal (help) */}
      <div className="shortcuts-modal" id="shortcuts-modal" style={{ display: shortcutsOpen ? 'flex' : 'none' }}>
        <div className="modal-content shortcuts-content">
          <div className="modal-header">
            <h3>Keyboard Shortcuts</h3>
            <button className="close-btn" onClick={() => setShortcutsOpen(false)} aria-label="Close shortcuts help">×</button>
          </div>
          <div className="modal-body">
            <div className="shortcuts-sections">
              <div className="shortcuts-section">
                <h4>Navigation</h4>
                <div className="shortcuts-list">
                  <div className="shortcut-row"><kbd>Alt + 1</kbd><span>Go to Brand section</span></div>
                  <div className="shortcut-row"><kbd>Alt + 2</kbd><span>Go to Colors section</span></div>
                  <div className="shortcut-row"><kbd>Alt + 3</kbd><span>Go to Typography section</span></div>
                </div>
              </div>
              <div className="shortcuts-section">
                <h4>General</h4>
                <div className="shortcuts-list">
                  <div className="shortcut-row"><kbd>Ctrl + K</kbd><span>Open command palette</span></div>
                  <div className="shortcut-row"><kbd>Escape</kbd><span>Close modals/dropdowns</span></div>
                  <div className="shortcut-row"><kbd>?</kbd><span>Show this help</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Modal Demo */}
      <div className="accessible-modal" id="accessible-modal" style={{ display: accessibleOpen ? 'flex' : 'none' }} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-content" ref={accessibleRef}>
          <div className="modal-header">
            <h3 id="modal-title">Accessible Modal Demo</h3>
            <button className="close-btn" onClick={() => setAccessibleOpen(false)} aria-label="Close modal">×</button>
          </div>
          <div className="modal-body">
            <p>This modal demonstrates proper focus trapping and accessibility patterns.</p>
            <div className="modal-form">
              <label htmlFor="demo-input">Try tabbing through these elements:</label>
              <input type="text" id="demo-input" placeholder="First input" />
              <input type="text" placeholder="Second input" />
              <select>
                <option>Option 1</option>
                <option>Option 2</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={() => setAccessibleOpen(false)}>Cancel</button>
            <button className="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </div>
  );
}


