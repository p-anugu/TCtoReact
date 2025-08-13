import React from 'react';

export default function StatusDashboard() {
  return (
    <div className="status-dashboard">
      <div className="status-header">
        <h4>System Status</h4>
        <div className="overall-status maintenance">Under Maintenance</div>
      </div>

      <div className="service-status-list">
        <div className="service-item">
          <div className="service-info">
            <span className="service-name">Shopping Cart</span>
            <span className="service-description">Product purchases and checkout</span>
          </div>
          <div className="service-status offline">Offline</div>
        </div>
        <div className="service-item">
          <div className="service-info">
            <span className="service-name">User Dashboard</span>
            <span className="service-description">Account management and analytics</span>
          </div>
        <div className="service-status maintenance">Limited</div>
        </div>
        <div className="service-item">
          <div className="service-info">
            <span className="service-name">API Services</span>
            <span className="service-description">Third-party integrations</span>
          </div>
          <div className="service-status offline">Offline</div>
        </div>
        <div className="service-item">
          <div className="service-info">
            <span className="service-name">Support Portal</span>
            <span className="service-description">Help documentation and tickets</span>
          </div>
          <div className="service-status online">Operational</div>
        </div>
      </div>

      <div className="maintenance-timeline">
        <h5>Maintenance Timeline</h5>
        <div className="timeline-items">
          <div className="timeline-item completed">
            <span className="timeline-time">2:00 AM</span>
            <span className="timeline-task">Backup systems started</span>
          </div>
          <div className="timeline-item completed">
            <span className="timeline-time">2:15 AM</span>
            <span className="timeline-task">Database migration begun</span>
          </div>
          <div className="timeline-item current">
            <span className="timeline-time">2:45 AM</span>
            <span className="timeline-task">Server upgrades in progress</span>
          </div>
          <div className="timeline-item pending">
            <span className="timeline-time">3:30 AM</span>
            <span className="timeline-task">System testing and validation</span>
          </div>
          <div className="timeline-item pending">
            <span className="timeline-time">4:00 AM</span>
            <span className="timeline-task">Services restoration</span>
          </div>
        </div>
      </div>
    </div>
  );
}


