import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// Command Palette overlay and modal rely on existing CSS classes:
// .command-palette-overlay, .command-palette-modal, .command-search-input, etc.
export default function CommandPalette({ open, onClose, commands }) {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const inputRef = useRef(null);

  // Default commands mirror original index.html/js content
  const defaultCommands = useMemo(() => (
    commands && commands.length ? commands : [
      { category: 'actions', id: 'new-product', name: 'Create New Product', description: 'Add a new product to your catalog', shortcut: 'Ctrl+N', icon: '➕' },
      { category: 'actions', id: 'view-orders', name: 'View Recent Orders', description: 'See latest customer orders', shortcut: 'Ctrl+O', icon: '📦' },
      { category: 'actions', id: 'analytics', name: 'Open Analytics', description: 'View performance metrics', shortcut: 'Ctrl+A', icon: '📊' },
      { category: 'navigation', id: 'go-dashboard', name: 'Go to Dashboard', description: 'Navigate to main dashboard', icon: '🏠' },
      { category: 'navigation', id: 'go-products', name: 'Go to Products', description: 'Manage your product catalog', icon: '🛒' },
      { category: 'navigation', id: 'go-customers', name: 'Go to Customers', description: 'View customer database', icon: '👥' },
      { category: 'navigation', id: 'go-settings', name: 'Go to Settings', description: 'Configure your account', icon: '⚙️' },
      { category: 'recent', id: 'recent-1', name: 'Premium Course Bundle', description: 'Last edited 2 hours ago', icon: '📄' },
      { category: 'recent', id: 'recent-2', name: 'Q4 Sales Report', description: 'Last viewed yesterday', icon: '📊' },
    ]
  ), [commands]);

  const [query, setQuery] = useState('');
  const [highlightIndex, setHighlightIndex] = useState(-1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return defaultCommands;
    return defaultCommands.filter(c =>
      c.name.toLowerCase().includes(q) ||
      (c.description || '').toLowerCase().includes(q) ||
      (c.id || '').toLowerCase().includes(q)
    );
  }, [defaultCommands, query]);

  const grouped = useMemo(() => {
    const byCat = new Map();
    for (const cmd of filtered) {
      if (!byCat.has(cmd.category)) byCat.set(cmd.category, []);
      byCat.get(cmd.category).push(cmd);
    }
    return Array.from(byCat.entries());
  }, [filtered]);

  const flatList = useMemo(() => filtered, [filtered]);

  // Focus management when opening
  useEffect(() => {
    if (!open) return;
    // Small delay to ensure render
    const t = setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 0);
    return () => clearTimeout(t);
  }, [open]);

  // Focus trap and keyboard handling inside modal
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightIndex(i => Math.min(i + 1, flatList.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightIndex(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter') {
        if (highlightIndex >= 0 && highlightIndex < flatList.length) {
          execute(flatList[highlightIndex]);
        }
      } else if (e.key === 'Tab') {
        // trap focus within modal
        const focusable = modalRef.current?.querySelectorAll(
          'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, flatList, highlightIndex, onClose]);

  const execute = useCallback((cmd) => {
    onClose?.();
    if (window.showToast) {
      window.showToast('success', 'Command Executed', cmd.name);
    }
  }, [onClose]);

  const handleOverlayClick = useCallback((e) => {
    if (e.target === overlayRef.current) onClose?.();
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="command-palette-overlay show"
      style={{ display: 'flex' }}
      role="dialog"
      aria-modal="true"
      onClick={handleOverlayClick}
    >
      <div ref={modalRef} className="command-palette-modal">
        <div className="command-palette-header">
          <div className="command-search-container">
            <span className="command-search-icon" aria-hidden>🔍</span>
            <input
              ref={inputRef}
              type="text"
              className="command-search-input"
              placeholder="Type a command or search..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setHighlightIndex(-1); }}
              autoComplete="off"
            />
            <button className="command-close-btn" onClick={onClose} aria-label="Close command palette">
              <kbd>Esc</kbd>
            </button>
          </div>
        </div>

        <div className="command-palette-content">
          {flatList.length === 0 ? (
            <div className="command-empty-state" style={{ display: 'block' }}>
              <div className="empty-state-icon">🔍</div>
              <div className="empty-state-title">No commands found</div>
              <div className="empty-state-description">Try a different search term</div>
            </div>
          ) : (
            <div className="command-categories">
              {grouped.map(([category, items]) => (
                <div key={category} className="command-category" data-category={category}>
                  <div className="command-category-title">
                    {category === 'actions' ? 'Quick Actions' : category === 'navigation' ? 'Navigation' : 'Recently Accessed'}
                  </div>
                  <div className="command-list">
                    {items.map((item) => {
                      const idx = flatList.indexOf(item);
                      const active = idx === highlightIndex;
                      return (
                        <div
                          key={item.id}
                          className={`command-item${active ? ' active' : ''}`}
                          onMouseEnter={() => setHighlightIndex(idx)}
                          onClick={() => execute(item)}
                        >
                          <div className="command-icon" aria-hidden>{item.icon}</div>
                          <div className="command-details">
                            <div className="command-name">{item.name}</div>
                            <div className="command-description">{item.description}</div>
                          </div>
                          {item.shortcut ? (
                            <div className="command-shortcut"><kbd>{item.shortcut}</kbd></div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="command-palette-footer">
          <div className="command-tips">
            <span className="command-tip"><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
            <span className="command-tip"><kbd>Enter</kbd> Execute</span>
            <span className="command-tip"><kbd>Esc</kbd> Close</span>
          </div>
        </div>
      </div>
    </div>
  );
}


