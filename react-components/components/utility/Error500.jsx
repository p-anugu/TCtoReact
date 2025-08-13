import React, { useEffect, useState } from 'react';

export default function Error500() {
  const [count, setCount] = useState(30);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      if (!auto) return;
      setCount((c) => (c > 1 ? c - 1 : 30));
    }, 1000);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <div className="error-page-preview">
      <div className="error-page error-500">
        <div className="error-illustration">
          <div className="error-code">500</div>
          <div className="error-graphic"><span className="server-icon">🖥️</span><span className="error-symbol">⚠️</span></div>
        </div>
        <div className="error-content">
          <h1>Internal Server Error</h1>
          <p className="error-message">Something went wrong on our end. We're already working to fix this issue. Please try again in a few moments.</p>
          <div className="error-status">
            <div className="status-item"><span className="status-label">Error ID:</span><span className="status-value">ERR-2024-001-XYZ</span><button className="btn btn-sm btn-ghost" onClick={()=> window.copyErrorId && window.copyErrorId()}>Copy</button></div>
            <div className="status-item"><span className="status-label">Time:</span><span className="status-value">Jan 15, 2024 at 2:45 PM EST</span></div>
            <div className="status-item"><span className="status-label">Status:</span><span className="status-badge investigating">Investigating</span></div>
          </div>
          <div className="error-actions">
            <button className="btn btn-primary" onClick={()=> window.retryRequest && window.retryRequest()}>Try Again</button>
            <button className="btn btn-secondary" onClick={()=> window.checkStatus && window.checkStatus()}>Check Status Page</button>
            <button className="btn btn-outline" onClick={()=> window.contactSupport && window.contactSupport()}>Contact Support</button>
          </div>
          <div className="auto-refresh">
            <span className="refresh-text">Page will automatically refresh in <span id="refresh-countdown">{count}</span> seconds</span>
            <button className="btn btn-sm btn-ghost" onClick={()=> setAuto(false)}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}


