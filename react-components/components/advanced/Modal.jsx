import React, { useCallback, useEffect, useMemo, useRef } from 'react';

// Base Modal component with focus trap and a11y
// Uses existing CSS classes from styles/components.css to maintain visual parity
export default function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  initialFocusRef,
  ariaLabelledById,
  closeOnOverlayClick = true,
  closeOnEsc = true,
}) {
  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  const focusableSelectors = useMemo(
    () => [
      'a[href]','button:not([disabled])','textarea:not([disabled])','input:not([disabled])',
      'select:not([disabled])','[tabindex]:not([tabindex="-1"])'
    ],
    []
  );

  const getFocusableElements = useCallback(() => {
    const container = contentRef.current;
    if (!container) return [];
    return Array.from(container.querySelectorAll(focusableSelectors.join(',')));
  }, [focusableSelectors]);

  // Handle opening: save focus and move focus inside modal
  useEffect(() => {
    if (!open) return;
    previouslyFocusedRef.current = document.activeElement;

    const focusTarget = initialFocusRef?.current || getFocusableElements()[0];
    if (focusTarget && typeof focusTarget.focus === 'function') {
      // Delay to ensure element is mounted
      setTimeout(() => focusTarget.focus(), 0);
    }

    return () => {
      // Restore focus to the previously focused element
      if (previouslyFocusedRef.current && typeof previouslyFocusedRef.current.focus === 'function') {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [open, getFocusableElements, initialFocusRef]);

  // Focus trap + Escape close
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event) {
      if (closeOnEsc && event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = getFocusableElements();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !contentRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (active === last || !contentRef.current.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, closeOnEsc, onClose, getFocusableElements]);

  const handleOverlayClick = useCallback(
    (e) => {
      if (!closeOnOverlayClick) return;
      if (e.target === overlayRef.current) {
        onClose?.();
      }
    },
    [closeOnOverlayClick, onClose]
  );

  // Render overlay with active class for CSS-driven animation
  return (
    <div
      ref={overlayRef}
      className={`modal-overlay${open ? ' active' : ''}`}
      style={{ display: open ? undefined : 'none' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledById}
      onClick={handleOverlayClick}
    >
      <div ref={contentRef} className="modal">
        {title ? (
          <div className="modal-header">
            <h3 className="modal-title" id={ariaLabelledById}>{title}</h3>
          </div>
        ) : null}
        <div className="modal-body">
          {children}
        </div>
        {footer ? (
          <div className="modal-footer">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

// Simple confirm-style footer builder
export function ModalFooterActions({ onCancel, onConfirm, confirmLabel = 'Confirm', cancelLabel = 'Cancel' }) {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
      <button className="btn btn-ghost" onClick={onCancel}>{cancelLabel}</button>
      <button className="btn btn-primary" onClick={onConfirm}>{confirmLabel}</button>
    </div>
  );
}


