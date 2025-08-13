import React from 'react';

export default function MaintenancePage() {
  return (
    <div className="maintenance-page-preview">
      <div className="maintenance-page">
        <div className="maintenance-header">
          <div className="logo-placeholder">ThriveCart</div>
        </div>
        <div className="maintenance-content">
          <div className="maintenance-illustration">
            <div className="gear-animation">
              <span className="gear">⚙️</span>
              <span className="gear gear-small">⚙️</span>
            </div>
          </div>
          <h1>We'll be back soon!</h1>
          <p className="maintenance-message">
            ThriveCart is currently undergoing scheduled maintenance to improve your experience.
            We expect to be back online in approximately <strong>2 hours</strong>.
          </p>
          <div className="maintenance-details">
            <div className="detail-item">
              <strong>What's happening:</strong>
              <span>Server upgrades and security updates</span>
            </div>
            <div className="detail-item">
              <strong>Expected duration:</strong>
              <span>2:00 AM - 4:00 AM EST (2 hours)</span>
            </div>
            <div className="detail-item">
              <strong>Status updates:</strong>
              <span>Follow @ThriveCart on Twitter</span>
            </div>
          </div>
          <div className="maintenance-actions">
            <button className="btn btn-primary" onClick={() => window.showToast && window.showToast('info', 'Page Refresh', 'Refreshing page...')}>Refresh Page</button>
            <button className="btn btn-secondary" onClick={() => window.showToast && window.showToast('info', 'Status Check', 'Opening status page...')}>Check Status</button>
          </div>
          <div className="maintenance-progress">
            <div className="progress-info">
              <span>Maintenance Progress</span>
              <span>65% Complete</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '65%' }}></div>
            </div>
          </div>
          <div className="emergency-contact">
            <p>Need urgent support? Contact us at <a href="mailto:emergency@thrivecart.com">emergency@thrivecart.com</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}


