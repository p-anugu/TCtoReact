import React, { useState } from 'react';

export default function MaintenanceBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="maintenance-banner" id="maintenance-banner">
      <div className="banner-content">
        <div className="banner-icon">🔧</div>
        <div className="banner-message">
          <strong>Scheduled Maintenance</strong>
          <p>ThriveCart will undergo maintenance on Jan 20, 2024 from 2:00 AM - 4:00 AM EST. Limited functionality expected.</p>
        </div>
        <div className="banner-actions">
          <button className="btn btn-sm btn-primary" onClick={() => window.showToast && window.showToast('info', 'Maintenance Details', 'Opening detailed maintenance information')}>Learn More</button>
          <button className="btn btn-sm btn-ghost" onClick={() => setVisible(false)}>×</button>
        </div>
      </div>
      <div className="maintenance-countdown">
        <span className="countdown-label">Starts in:</span>
        <div className="countdown-timer" id="maintenance-countdown">
          <div className="time-unit"><span className="time-value" id="days">05</span><span className="time-label">days</span></div>
          <div className="time-unit"><span className="time-value" id="hours">14</span><span className="time-label">hours</span></div>
          <div className="time-unit"><span className="time-value" id="minutes">32</span><span className="time-label">min</span></div>
        </div>
      </div>
    </div>
  );
}


