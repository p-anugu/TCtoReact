import React from 'react';

export default function Error403() {
  return (
    <div className="error-page-preview">
      <div className="error-page error-403">
        <div className="error-illustration">
          <div className="error-code">403</div>
          <div className="error-graphic"><span className="lock-icon">🔒</span><span className="key-icon">🔑</span></div>
        </div>
        <div className="error-content">
          <h1>Access Denied</h1>
          <p className="error-message">You don't have permission to access this page. This might be because you need to upgrade your plan or request access from your administrator.</p>
          <div className="access-info">
            <div className="info-item"><strong>Current Plan:</strong><span className="plan-badge starter">Starter</span></div>
            <div className="info-item"><strong>Required Plan:</strong><span className="plan-badge professional">Professional or higher</span></div>
          </div>
          <div className="upgrade-options">
            <h3>Get access by:</h3>
            <div className="option-cards">
              <div className="option-card"><div className="option-icon">⬆️</div><h4>Upgrade Plan</h4><p>Unlock this feature and more with Professional plan</p><button className="btn btn-primary" onClick={()=> window.upgradePlan && window.upgradePlan()}>Upgrade Now</button></div>
              <div className="option-card"><div className="option-icon">👥</div><h4>Request Access</h4><p>Ask your team administrator for permission</p><button className="btn btn-secondary" onClick={()=> window.requestAccess && window.requestAccess()}>Request Access</button></div>
              <div className="option-card"><div className="option-icon">📞</div><h4>Contact Support</h4><p>Get help from our support team</p><button className="btn btn-outline" onClick={()=> window.contactSupport && window.contactSupport()}>Get Help</button></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


