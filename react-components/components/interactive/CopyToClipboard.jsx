import React from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export function CopyText({ text = 'https://thrivecart.com/design-system' }) {
  const [copied, setCopied] = React.useState(false);

  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.showToast && window.showToast('success', 'Copied!', 'Text copied to clipboard');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.showToast && window.showToast('error', 'Error', 'Failed to copy to clipboard');
    }
  };

  return (
    <div className="copy-item">
      <div className="copy-container">
        <input className="input-field copy-input" value={text} readOnly />
        <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={doCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}

export function CopyCode({ code = 'const hello = "world";' }) {
  const doCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      window.showToast && window.showToast('success', 'Copied!', 'Code copied to clipboard');
    } catch {
      window.showToast && window.showToast('error', 'Error', 'Failed to copy code');
    }
  };

  return (
    <div className="copy-code-block">
      <div className="code-container">
        <pre className="code-block">{code}</pre>
        <button className="copy-code-btn" onClick={doCopy}>Copy Code</button>
      </div>
    </div>
  );
}
