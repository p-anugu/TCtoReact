import React, { useEffect, useMemo, useState } from 'react';

export default function ConnectionStatus() {
  const [status, setStatus] = useState('online'); // 'online' | 'slow' | 'offline'
  const [lastSync, setLastSync] = useState('just now');

  useEffect(() => {
    const id = setInterval(() => {
      if (status === 'online') setLastSync('just now');
    }, 30000);
    return () => clearInterval(id);
  }, [status]);

  const statusIcon = useMemo(() => {
    if (status === 'online') return '🟢';
    if (status === 'slow') return '🟡';
    return '🔴';
  }, [status]);

  const connectionType = status === 'online' ? 'WiFi' : status === 'slow' ? 'Mobile' : 'None';
  const connectionSpeed = status === 'online' ? 'Fast' : status === 'slow' ? 'Slow' : 'No connection';
  const signalStrength = status === 'online' ? 'Strong signal' : status === 'slow' ? 'Weak signal' : 'No signal';

  function changeStatus(next) {
    setStatus(next);
    window.showToast && window.showToast('info', 'Connection Status', `Connection changed to ${next}`);
  }

  return (
    <div className="offline-demo" style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <div className="state-section">
        <h3>Connection Status Bar</h3>
        <div className={`connection-status-bar ${status}`} id="connection-status">
          <div className="status-indicator">
            <span className="status-icon">{statusIcon}</span>
            <span className="status-text">{status === 'online' ? 'Connected' : status === 'slow' ? 'Slow Connection' : 'Offline'}</span>
          </div>
          <div className="connection-details">
            <span className="signal-strength">{signalStrength}</span>
            <span className="last-sync">Last sync: {lastSync}</span>
          </div>
        </div>
        <div className="demo-controls">
          <h4>Simulate Connection States:</h4>
          <button className="btn btn-sm btn-success" onClick={() => changeStatus('online')}>Online</button>
          <button className="btn btn-sm btn-warning" onClick={() => changeStatus('slow')}>Slow Connection</button>
          <button className="btn btn-sm btn-danger" onClick={() => changeStatus('offline')}>Offline</button>
        </div>
      </div>

      <div className="state-section">
        <h3>Offline Mode Banner</h3>
        <OfflineBanner status={status} onRetry={() => window.showToast && window.showToast('info', 'Retry', 'Checking connection...')} />
      </div>

      <div className="state-section">
        <h3>Offline Page State</h3>
        <OfflineOverlay />
      </div>
    </div>
  );
}

function OfflineBanner({ status, onRetry }) {
  const [hidden, setHidden] = useState(status !== 'offline');
  useEffect(() => setHidden(status !== 'offline'), [status]);
  if (hidden) return null;
  return (
    <div className="offline-banner" id="offline-banner">
      <div className="banner-content">
        <div className="banner-icon">📡</div>
        <div className="banner-message">
          <strong>You're currently offline</strong>
          <p>Your changes will be saved locally and synced when connection is restored.</p>
        </div>
        <div className="banner-actions">
          <button className="btn btn-sm btn-outline" onClick={onRetry}>Retry Connection</button>
          <button className="btn btn-sm btn-ghost" onClick={() => setHidden(true)}>×</button>
        </div>
      </div>
      <div className="sync-queue">
        <span className="queue-info">3 changes pending sync</span>
      </div>
    </div>
  );
}

function OfflineOverlay() {
  const [show, setShow] = useState(false);
  return (
    <div className="offline-page-preview">
      {show && (
        <div className="offline-overlay" style={{ position: 'relative', display: 'flex' }} id="offline-overlay">
          <div className="offline-content">
            <div className="offline-illustration">
              <div className="wifi-icon">
                <span>📶</span>
                <div className="signal-bars">
                  <div className="bar bar-1"></div>
                  <div className="bar bar-2"></div>
                  <div className="bar bar-3"></div>
                </div>
              </div>
            </div>
            <h2>You're offline</h2>
            <p>It looks like you've lost your internet connection. Don't worry, you can still:</p>
            <ul className="offline-features">
              <li>✓ View cached pages</li>
              <li>✓ Continue working on drafts</li>
              <li>✓ Access recently viewed content</li>
            </ul>
            <div className="offline-actions">
              <button className="btn btn-primary" onClick={() => window.showToast && window.showToast('info', 'Try Again', 'Checking connection...')}>Try Again</button>
              <button className="btn btn-secondary" onClick={() => window.showToast && window.showToast('info', 'Cached', 'Showing cached content')}>View Cached Content</button>
            </div>
            <div className="auto-retry">
              <span className="retry-text">Automatically retrying in 30s</span>
            </div>
          </div>
        </div>
      )}
      <button className="btn btn-warning" onClick={() => setShow((v) => !v)}>
        {show ? 'Hide Offline State' : 'Preview Offline State'}
      </button>
    </div>
  );
}


