import React from 'react';

export default function AccountCreated() {
  return (
    <div className="success-page-preview">
      <div className="success-page account-success">
        <div className="success-header">
          <div className="success-animation">
            <div className="welcome-badge"><span className="badge-icon">🎉</span><span className="badge-text">Welcome!</span></div>
          </div>
          <h1>Account Created Successfully!</h1>
          <p className="success-message">Welcome to ThriveCart! Your account has been created and you're ready to start building your e-commerce empire.</p>
        </div>
        <div className="welcome-checklist">
          <h3>Let's get you started</h3>
          <div className="checklist-items">
            <div className="checklist-item completed"><span className="check-icon">✓</span><span className="check-text">Account created</span><span className="check-status">Done</span></div>
            <div className="checklist-item"><span className="check-icon">○</span><span className="check-text">Complete your profile</span><button className="btn btn-sm btn-primary" onClick={()=> window.completeProfile && window.completeProfile()}>Complete</button></div>
            <div className="checklist-item"><span className="check-icon">○</span><span className="check-text">Add your first product</span><button className="btn btn-sm btn-secondary" onClick={()=> window.addFirstProduct && window.addFirstProduct()}>Add Product</button></div>
            <div className="checklist-item"><span className="check-icon">○</span><span className="check-text">Set up payment processing</span><button className="btn btn-sm btn-outline" onClick={()=> window.setupPayments && window.setupPayments()}>Setup</button></div>
          </div>
          <div className="checklist-progress"><span className="progress-text">1 of 4 completed</span><div className="progress-bar"><div className="progress-fill" style={{ width: '25%' }}></div></div></div>
        </div>
        <div className="welcome-resources">
          <h3>Helpful Resources</h3>
          <div className="resource-grid">
            <div className="resource-card"><div className="resource-icon">📖</div><h4>Getting Started Guide</h4><p>Step-by-step tutorial to set up your first cart</p><button className="btn btn-outline btn-sm" onClick={()=> window.openGuide && window.openGuide()}>Read Guide</button></div>
            <div className="resource-card"><div className="resource-icon">🎥</div><h4>Video Tutorials</h4><p>Watch our comprehensive video training series</p><button className="btn btn-outline btn-sm" onClick={()=> window.watchTutorials && window.watchTutorials()}>Watch Videos</button></div>
            <div className="resource-card"><div className="resource-icon">👥</div><h4>Community Support</h4><p>Join thousands of entrepreneurs in our community</p><button className="btn btn-outline btn-sm" onClick={()=> window.joinCommunity && window.joinCommunity()}>Join Community</button></div>
          </div>
        </div>
        <div className="success-actions"><button className="btn btn-primary btn-large" onClick={()=> window.goToDashboard && window.goToDashboard()}>Go to Dashboard</button><button className="btn btn-secondary" onClick={()=> window.takeQuickTour && window.takeQuickTour()}>Take Quick Tour</button></div>
      </div>
    </div>
  );
}


