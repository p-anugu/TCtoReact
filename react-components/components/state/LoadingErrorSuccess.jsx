import React, { useEffect, useState } from 'react';

export default function LoadingErrorSuccess() {
  const [state, setState] = useState('idle'); // 'idle' | 'loading' | 'error' | 'success'

  useEffect(() => {
    if (state === 'loading') {
      const id = setTimeout(() => setState('success'), 1500);
      return () => clearTimeout(id);
    }
  }, [state]);

  return (
    <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
        <button className="btn btn-primary" onClick={() => setState('loading')}>Simulate Loading</button>
        <button className="btn btn-secondary" onClick={() => setState('error')}>Simulate Error</button>
        <button className="btn btn-secondary" onClick={() => setState('success')}>Simulate Success</button>
      </div>

      {state === 'loading' && (
        <div className="loading-spinner" role="status" aria-live="polite">
          <span className="sr-only">Loading...</span>
        </div>
      )}

      {state === 'error' && (
        <div className="alert error" role="alert">
          <strong>Error:</strong> Something went wrong. Please try again.
        </div>
      )}

      {state === 'success' && (
        <div className="alert success" role="status" aria-live="polite">
          <strong>Success:</strong> Operation completed successfully.
        </div>
      )}
    </div>
  );
}


