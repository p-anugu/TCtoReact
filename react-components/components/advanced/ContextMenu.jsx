import React, { useCallback, useEffect, useRef, useState } from 'react';

// ContextMenu uses existing .context-menu styles from components.css
export default function ContextMenu({ items = [], onClose, position }) {
  const menuRef = useRef(null);
  const [coords, setCoords] = useState(position || { x: 0, y: 0 });

  // Update coordinates when parent provides a new position
  useEffect(() => {
    if (position && (position.x !== coords.x || position.y !== coords.y)) {
      setCoords(position);
    }
  }, [position, coords.x, coords.y]);

  const handleGlobalClick = useCallback((e) => {
    if (menuRef.current && !menuRef.current.contains(e.target)) onClose?.();
  }, [onClose]);

  const handleEscape = useCallback((e) => { if (e.key === 'Escape') onClose?.(); }, [onClose]);

  useEffect(() => {
    document.addEventListener('click', handleGlobalClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleGlobalClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [handleGlobalClick, handleEscape]);

  return (
    <div
      ref={menuRef}
      id="context-menu"
      className="context-menu"
      style={{
        position: 'fixed',
        left: coords.x,
        top: coords.y,
        display: 'block',
        visibility: 'visible',
        opacity: 1,
        zIndex: 10000,
        pointerEvents: 'auto'
      }}
      role="menu"
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, idx) => {
        if (item.type === 'separator') {
          return <div key={`sep-${idx}`} className="context-menu-separator" />;
        }
        const { label, icon, danger, onClick } = item;
        return (
          <div
            key={label + idx}
            className={`context-menu-item${danger ? ' danger' : ''}`}
            role="menuitem"
            onClick={() => { onClick?.(); onClose?.(); }}
          >
            {icon ? <span className="context-icon" aria-hidden>{icon}</span> : null}
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}