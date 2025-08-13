import React, { useEffect } from 'react';

// Mirrors the Network Status Widget structure from index.html so existing styles apply
export default function NetworkStatusWidget() {
  useEffect(() => {
    // Match original behavior: periodically update last sync when online
    const id = setInterval(() => {
      const badge = document.getElementById('network-badge');
      const lastSync = document.getElementById('last-sync-time');
      if (badge && badge.classList.contains('online') && lastSync) {
        lastSync.textContent = 'just now';
      }
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="network-widget">
      <div className="network-status">
        <div className="status-header">
          <h4>Network Status</h4>
          <div className="status-badge online" id="network-badge">Online</div>
        </div>
        <div className="status-metrics">
          <div className="metric">
            <span className="metric-label">Connection</span>
            <span className="metric-value" id="connection-type">WiFi</span>
          </div>
          <div className="metric">
            <span className="metric-label">Speed</span>
            <span className="metric-value" id="connection-speed">Fast</span>
          </div>
          <div className="metric">
            <span className="metric-label">Last Sync</span>
            <span className="metric-value" id="last-sync-time">2 min ago</span>
          </div>
        </div>
        <div className="sync-status">
          <div className="sync-progress">
            <div className="progress-bar">
              <div className="progress-fill" id="sync-progress" style={{ width: '100%' }}></div>
            </div>
            <span className="sync-text">All changes synced</span>
          </div>
        </div>
      </div>
    </div>
  );
}


