import React from 'react';

export default function MobileLayouts() {
  return (
    <div className="mobile-layouts-demo">
      <div className="layout-example">
        <h3 className="layout-title">Mobile Stack Layout</h3>
        <div className="mobile-stack-demo">
          <div className="mobile-stack-header">
            <h2>Dashboard Overview</h2>
            <button className="mobile-menu-toggle">☰</button>
          </div>
          <div className="mobile-stack-content">
            <div className="mobile-stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-value">1,234</div>
                <div className="stat-label">Total Sales</div>
              </div>
            </div>
            <div className="mobile-stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <div className="stat-value">567</div>
                <div className="stat-label">New Customers</div>
              </div>
            </div>
            <div className="mobile-stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <div className="stat-value">$45,678</div>
                <div className="stat-label">Revenue</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="layout-example">
        <h3 className="layout-title">Mobile Tab Navigation</h3>
        <div className="mobile-tabs-demo">
          <div className="mobile-tab-content">
            <div className="tab-pane active" id="tab-overview-react">
              <h3>Overview</h3>
              <p>Key metrics and recent activity overview</p>
              <div className="mobile-list">
                <div className="mobile-list-item">
                  <span className="list-icon">📈</span>
                  <span className="list-text">Sales increased by 15%</span>
                </div>
                <div className="mobile-list-item">
                  <span className="list-icon">🎯</span>
                  <span className="list-text">Goal completion: 85%</span>
                </div>
              </div>
            </div>
            <div className="tab-pane" id="tab-analytics-react">
              <h3>Analytics</h3>
              <p>Detailed performance analytics and insights</p>
              <div className="mobile-chart-placeholder">📊 Chart would be displayed here</div>
            </div>
            <div className="tab-pane" id="tab-reports-react">
              <h3>Reports</h3>
              <p>Generate and download detailed reports</p>
              <button className="btn btn-primary btn-full">Generate Report</button>
            </div>
          </div>
          <div className="mobile-tab-bar">
            <button className="mobile-tab active" onClick={() => switchMobileTab('overview-react')} data-tab="overview-react">
              <span className="tab-icon">📊</span>
              <span className="tab-label">Overview</span>
            </button>
            <button className="mobile-tab" onClick={() => switchMobileTab('analytics-react')} data-tab="analytics-react">
              <span className="tab-icon">📈</span>
              <span className="tab-label">Analytics</span>
            </button>
            <button className="mobile-tab" onClick={() => switchMobileTab('reports-react')} data-tab="reports-react">
              <span className="tab-icon">📋</span>
              <span className="tab-label">Reports</span>
            </button>
          </div>
        </div>
      </div>

      <div className="layout-example">
        <h3 className="layout-title">Mobile Action Sheets</h3>
        <div className="mobile-action-demo">
          <div className="demo-content">
            <p>Tap the button below to see a mobile action sheet</p>
            <button className="btn btn-primary" onClick={() => showActionSheet('mobile-action-sheet-react')}>Show Actions</button>
          </div>
        </div>
      </div>

      <div className="mobile-action-sheet" id="mobile-action-sheet-react" style={{ display: 'none' }}>
        <div className="action-sheet-backdrop" onClick={() => hideActionSheet('mobile-action-sheet-react')} />
        <div className="action-sheet-content">
          <div className="action-sheet-header">
            <h3>Choose an Action</h3>
            <button className="action-sheet-close" onClick={() => hideActionSheet('mobile-action-sheet-react')}>×</button>
          </div>
          <div className="action-sheet-actions">
            <button className="action-sheet-btn" onClick={() => sheetAction('edit')}>
              <span className="action-icon">✏️</span>
              <span className="action-text">Edit Item</span>
            </button>
            <button className="action-sheet-btn" onClick={() => sheetAction('share')}>
              <span className="action-icon">📤</span>
              <span className="action-text">Share</span>
            </button>
            <button className="action-sheet-btn" onClick={() => sheetAction('duplicate')}>
              <span className="action-icon">📋</span>
              <span className="action-text">Duplicate</span>
            </button>
            <button className="action-sheet-btn danger" onClick={() => sheetAction('delete')}>
              <span className="action-icon">🗑️</span>
              <span className="action-text">Delete</span>
            </button>
          </div>
          <div className="action-sheet-footer">
            <button className="action-sheet-cancel" onClick={() => hideActionSheet('mobile-action-sheet-react')}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function switchMobileTab(tabName) {
  const tabs = document.querySelectorAll('.mobile-tab');
  tabs.forEach((tab) => {
    const isActive = tab.dataset.tab === tabName;
    tab.classList.toggle('active', isActive);
  });
  const panes = document.querySelectorAll('.tab-pane');
  panes.forEach((pane) => {
    const isActive = pane.id === `tab-${tabName}`;
    pane.classList.toggle('active', isActive);
  });
  window.showToast && window.showToast('info', 'Tab Navigation', `Switched to ${tabName.replace('-react','')} tab`);
}

function showActionSheet(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'flex';
  setTimeout(() => el.classList.add('show'), 10);
  window.showToast && window.showToast('info', 'Action Sheet', 'Opened');
}

function hideActionSheet(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('show');
  setTimeout(() => (el.style.display = 'none'), 300);
  window.showToast && window.showToast('info', 'Action Sheet', 'Closed');
}

function sheetAction(action) {
  hideActionSheet('mobile-action-sheet-react');
  const map = { edit: 'Edit action selected', share: 'Share action selected', duplicate: 'Duplicate action selected', delete: 'Delete action selected' };
  window.showToast && window.showToast('success', 'Action Selected', map[action] || action);
}


