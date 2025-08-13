import React, { useEffect, useRef, useState } from 'react';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export default function AccessibilityDemo() {
  const [liveMsg, setLiveMsg] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef(null);
  useFocusTrap(modalRef, modalOpen);

  useEffect(() => {
    if (!modalOpen) return;
    const first = modalRef.current?.querySelector('input, button');
    first && first.focus();
  }, [modalOpen]);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <a href="#main-content" className="sr-skip">Skip to main content</a>

      <div>
        <button className="btn btn-primary" onClick={() => setLiveMsg('Action completed successfully!')}>
          Send Live Region Message
        </button>
        <div role="status" aria-live="polite" style={{ marginTop: 'var(--space-2)' }}>
          {liveMsg}
        </div>
      </div>

      <div>
        <button className="btn btn-secondary" onClick={() => setModalOpen(true)}>
          Open Accessible Modal
        </button>
      </div>

      {modalOpen && (
        <div className="setup-wizard-overlay" style={{ display: 'flex' }}>
          <div className="setup-wizard-modal" role="dialog" aria-modal="true" aria-labelledby="a11y-modal-title" ref={modalRef}>
            <div className="wizard-header">
              <h3 id="a11y-modal-title">Accessible Modal</h3>
            </div>
            <div className="wizard-content">
              <div className="wizard-step-content active" data-step="1">
                <label htmlFor="a11y-input">Your name</label>
                <input id="a11y-input" type="text" className="form-control" placeholder="Type here" />
              </div>
            </div>
            <div className="wizard-footer">
              <button className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { setModalOpen(false); setLiveMsg('Saved!'); }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <p>
        Delete
        <span className="sr-only"> user John Smith</span>
      </p>
    </div>
  );
}


