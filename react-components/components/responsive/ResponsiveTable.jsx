import React, { useEffect, useState } from 'react';

// Responsive Data Tables: replicate index.html structure and js/components.js behavior
export default function ResponsiveTable() {
  const [view, setView] = useState('desktop');

  // Mimic initializeResponsiveTable default behavior
  useEffect(() => {
    setView('desktop');
  }, []);

  const isDesktopVisible = view === 'desktop' || view === 'tablet';
  const isMobileVisible = view === 'mobile';

  return (
    <div className="responsive-table-demo">
      <div className="table-view-controls">
        <label className="view-selector">
          <input type="radio" name="table-view" value="desktop" checked={view === 'desktop'} onChange={() => setView('desktop')} />
          <span>Desktop View</span>
        </label>
        <label className="view-selector">
          <input type="radio" name="table-view" value="tablet" checked={view === 'tablet'} onChange={() => setView('tablet')} />
          <span>Tablet View</span>
        </label>
        <label className="view-selector">
          <input type="radio" name="table-view" value="mobile" checked={view === 'mobile'} onChange={() => setView('mobile')} />
          <span>Mobile View</span>
        </label>
      </div>

      <div className={`responsive-table-container${view ? ' ' + view + '-view' : ''}`} id="responsive-table-container">
        {/* Desktop/Tablet Table */}
        <div className="table-wrapper desktop-table" style={{ display: isDesktopVisible ? 'block' : 'none', visibility: isDesktopVisible ? 'visible' : 'hidden' }}>
          <table className="responsive-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Order ID</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { initials: 'JS', name: 'John Smith', email: 'john@example.com', order: '#12345', product: 'Premium Plan', amount: '$99.00', statusClass: 'success', status: 'Completed', date: 'Dec 15, 2023' },
                { initials: 'ED', name: 'Emily Davis', email: 'emily@example.com', order: '#12346', product: 'Basic Plan', amount: '$29.00', statusClass: 'pending', status: 'Processing', date: 'Dec 14, 2023' },
                { initials: 'MJ', name: 'Michael Johnson', email: 'michael@example.com', order: '#12347', product: 'Enterprise Plan', amount: '$199.00', statusClass: 'error', status: 'Failed', date: 'Dec 13, 2023' },
              ].map((row, i) => (
                <tr key={i}>
                  <td>
                    <div className="customer-info">
                      <div className="customer-avatar">{row.initials}</div>
                      <div className="customer-details">
                        <div className="customer-name">{row.name}</div>
                        <div className="customer-email">{row.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="order-id">{row.order}</span></td>
                  <td>{row.product}</td>
                  <td><strong>{row.amount}</strong></td>
                  <td><span className={`status-badge ${row.statusClass}`}>{row.status}</span></td>
                  <td>{row.date}</td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-icon" title="View">👁️</button>
                      <button className="btn-icon" title="Edit">✏️</button>
                      <button className="btn-icon" title="More">⋯</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout */}
        <div className={`mobile-cards${isMobileVisible ? ' show' : ''}`} style={{ display: isMobileVisible ? 'flex' : 'none', visibility: isMobileVisible ? 'visible' : 'hidden' }}>
          {[
            { initials: 'JS', name: 'John Smith', email: 'john@example.com', order: '#12345', product: 'Premium Plan', amount: '$99.00', statusClass: 'success', status: 'Completed', date: 'Dec 15, 2023' },
            { initials: 'ED', name: 'Emily Davis', email: 'emily@example.com', order: '#12346', product: 'Basic Plan', amount: '$29.00', statusClass: 'pending', status: 'Processing', date: 'Dec 14, 2023' },
            { initials: 'MJ', name: 'Michael Johnson', email: 'michael@example.com', order: '#12347', product: 'Enterprise Plan', amount: '$199.00', statusClass: 'error', status: 'Failed', date: 'Dec 13, 2023' },
          ].map((row, i) => (
            <div className="mobile-card" key={i}>
              <div className="mobile-card-header">
                <div className="customer-info">
                  <div className="customer-avatar">{row.initials}</div>
                  <div className="customer-details">
                    <div className="customer-name">{row.name}</div>
                    <div className="customer-email">{row.email}</div>
                  </div>
                </div>
                <span className={`status-badge ${row.statusClass}`}>{row.status}</span>
              </div>
              <div className="mobile-card-body">
                <div className="card-row"><span className="card-label">Order:</span><span className="card-value">{row.order}</span></div>
                <div className="card-row"><span className="card-label">Product:</span><span className="card-value">{row.product}</span></div>
                <div className="card-row"><span className="card-label">Amount:</span><span className="card-value"><strong>{row.amount}</strong></span></div>
                <div className="card-row"><span className="card-label">Date:</span><span className="card-value">{row.date}</span></div>
              </div>
              <div className="mobile-card-footer">
                <button className="btn btn-primary btn-sm">View Details</button>
                <button className="btn btn-secondary btn-sm">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


