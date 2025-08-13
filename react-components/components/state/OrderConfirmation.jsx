import React from 'react';

export default function OrderConfirmation() {
  return (
    <div className="success-page-preview">
      <div className="success-page order-success">
        <div className="success-header">
          <div className="success-animation">
            <div className="checkmark-circle"><span className="checkmark">✓</span></div>
            <div className="celebration-confetti"><span className="confetti">🎉</span><span className="confetti">🎊</span><span className="confetti">✨</span></div>
          </div>
          <h1>Order Complete!</h1>
          <p className="success-message">Thank you for your purchase! Your order has been successfully processed and you'll receive a confirmation email shortly.</p>
        </div>
        <div className="order-details">
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="order-info">
              <div className="info-row"><span className="label">Order Number:</span><span className="value">#TC-2024-001234</span><button className="btn btn-sm btn-ghost" onClick={()=> window.copyOrderNumber && window.copyOrderNumber()}>Copy</button></div>
              <div className="info-row"><span className="label">Purchase Date:</span><span className="value">January 15, 2024</span></div>
              <div className="info-row"><span className="label">Total Amount:</span><span className="value total-amount">$197.00</span></div>
              <div className="info-row"><span className="label">Payment Method:</span><span className="value">•••• 4242 (Visa)</span></div>
            </div>
          </div>
          <div className="product-details">
            <h3>Your Purchase</h3>
            <div className="product-item">
              <div className="product-icon">📚</div>
              <div className="product-info">
                <h4>E-commerce Mastery Course</h4>
                <p>Complete digital marketing and sales funnel training</p>
                <div className="product-access"><span className="access-badge">Instant Access</span><span className="download-info">Download available immediately</span></div>
              </div>
              <div className="product-price">$197.00</div>
            </div>
          </div>
        </div>
        <div className="next-steps">
          <h3>What's Next?</h3>
          <div className="steps-grid">
            <div className="step-item"><div className="step-number">1</div><div className="step-content"><h4>Check Your Email</h4><p>Your receipt and access details have been sent to your email</p></div></div>
            <div className="step-item"><div className="step-number">2</div><div className="step-content"><h4>Access Your Course</h4><p>Login to your account to start learning immediately</p></div></div>
            <div className="step-item"><div className="step-number">3</div><div className="step-content"><h4>Join Community</h4><p>Connect with other students in our private Facebook group</p></div></div>
          </div>
        </div>
        <div className="success-actions">
          <button className="btn btn-primary btn-large" onClick={()=> window.accessProduct && window.accessProduct()}>Access Your Course</button>
          <button className="btn btn-secondary" onClick={()=> window.downloadReceipt && window.downloadReceipt()}>Download Receipt</button>
          <button className="btn btn-outline" onClick={()=> window.viewDashboard && window.viewDashboard()}>Go to Dashboard</button>
        </div>
        <div className="upsell-section">
          <h3>Complete Your Success Journey</h3>
          <div className="upsell-card">
            <div className="upsell-content">
              <h4>Add Private Coaching Session</h4>
              <p>Get personalized guidance with a 1-on-1 coaching call (60 minutes)</p>
              <div className="upsell-price"><span className="original-price">$497</span><span className="special-price">$297</span><span className="discount-badge">40% OFF</span></div>
            </div>
            <button className="btn btn-primary" onClick={()=> window.addCoaching && window.addCoaching()}>Add Coaching Session</button>
          </div>
        </div>
        <div className="social-sharing">
          <h3>Share Your Success</h3>
          <p>Tell your friends about your new course!</p>
          <div className="share-buttons">
            <button className="btn btn-social twitter" onClick={()=> window.shareOnTwitter && window.shareOnTwitter()}>Share on Twitter</button>
            <button className="btn btn-social facebook" onClick={()=> window.shareOnFacebook && window.shareOnFacebook()}>Share on Facebook</button>
            <button className="btn btn-social linkedin" onClick={()=> window.shareOnLinkedIn && window.shareOnLinkedIn()}>Share on LinkedIn</button>
          </div>
        </div>
      </div>
    </div>
  );
}


