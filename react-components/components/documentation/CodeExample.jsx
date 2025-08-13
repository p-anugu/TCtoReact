import React, { useState } from 'react';

// CodeExample
// Displays a code snippet with a copy-to-clipboard button, matching the
// original index.html structure/classes for visual parity.
// Uses existing CSS classes: copy-code-block, code-container, code-block, copy-code-btn
export default function CodeExample({ label = 'Copy Code', code = '', language = '' }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
      } else {
        // Fallback for non-secure contexts
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      // noop; copying may be blocked in some environments
    }
  }

  return (
    <div className="copy-code-block">
      <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-medium)' }}>
        {label}{language ? ` · ${language}` : ''}
      </label>
      <div className="code-container">
        <pre className="code-block"><code>{code}</code></pre>
        <button className="copy-code-btn" onClick={handleCopy} aria-label="Copy code">
          <span>📋</span>
          <span>{copied ? 'Copied' : 'Copy Code'}</span>
        </button>
      </div>
    </div>
  );
}


