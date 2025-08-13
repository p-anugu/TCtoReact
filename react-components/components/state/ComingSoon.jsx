import React from 'react';

export default function ComingSoon() {
  return (
    <div className="coming-soon-demo">
      {/* Coming Soon Landing Page */}
      <div className="state-section">
        <h3>Coming Soon Landing Page</h3>
        <div className="coming-soon-page">
          <div className="coming-soon-header">
            <div className="logo-section">
              <h1>ThriveCart 3.0</h1>
              <p className="tagline">The future of e-commerce is coming</p>
            </div>
          </div>
          <div className="coming-soon-content">
            <div className="announcement">
              <h2>Something amazing is coming</h2>
              <p className="announcement-text">
                We're working on the most powerful e-commerce platform ever created.
                Get ready for AI-powered cart optimization, advanced analytics, and seamless integrations.
              </p>
            </div>
            <div className="launch-countdown" id="launch-countdown">
              <h3>Launching in:</h3>
              <div className="countdown-display">
                <div className="countdown-unit"><span className="countdown-number" id="launch-days">42</span><span className="countdown-label">Days</span></div>
                <div className="countdown-separator">:</div>
                <div className="countdown-unit"><span className="countdown-number" id="launch-hours">15</span><span className="countdown-label">Hours</span></div>
                <div className="countdown-separator">:</div>
                <div className="countdown-unit"><span className="countdown-number" id="launch-minutes">28</span><span className="countdown-label">Minutes</span></div>
                <div className="countdown-separator">:</div>
                <div className="countdown-unit"><span className="countdown-number" id="launch-seconds">45</span><span className="countdown-label">Seconds</span></div>
              </div>
            </div>
            <div className="early-access">
              <h3>Get Early Access</h3>
              <p>Be among the first to experience ThriveCart 3.0. Join our waitlist for exclusive early access.</p>
              <form className="early-access-form" onSubmit={(e) => { e.preventDefault(); window.submitEarlyAccess && window.submitEarlyAccess(e.nativeEvent); }}>
                <div className="form-group">
                  <input type="email" placeholder="Enter your email address" className="form-control" required />
                  <button type="submit" className="btn btn-primary">Join Waitlist</button>
                </div>
                <div className="form-benefits"><span>✓ Early access notification</span><span>✓ Exclusive launch pricing</span><span>✓ Beta testing opportunities</span></div>
              </form>
              <div className="waitlist-stats"><span className="stats-text"><strong>12,847</strong> people have joined the waitlist</span></div>
            </div>
            <div className="feature-preview">
              <h3>What's Coming</h3>
              <div className="feature-grid">
                <div className="feature-card"><div className="feature-icon">🤖</div><h4>AI-Powered Optimization</h4><p>Intelligent cart optimization and conversion boosting</p></div>
                <div className="feature-card"><div className="feature-icon">📊</div><h4>Advanced Analytics</h4><p>Deep insights and predictive customer behavior analysis</p></div>
                <div className="feature-card"><div className="feature-icon">🔗</div><h4>Universal Integrations</h4><p>Connect with any platform using our new integration engine</p></div>
                <div className="feature-card"><div className="feature-icon">⚡</div><h4>Lightning Fast</h4><p>50% faster checkout with our new performance engine</p></div>
              </div>
            </div>
          </div>
          <div className="coming-soon-footer">
            <div className="social-proof">
              <p>Trusted by 50,000+ entrepreneurs worldwide</p>
              <div className="company-logos"><span className="logo-placeholder">Logo 1</span><span className="logo-placeholder">Logo 2</span><span className="logo-placeholder">Logo 3</span><span className="logo-placeholder">Logo 4</span></div>
            </div>
            <div className="contact-info"><p>Questions? Contact us at <a href="mailto:hello@thrivecart.com">hello@thrivecart.com</a></p></div>
          </div>
        </div>
      </div>

      {/* Feature Coming Soon Cards */}
      <div className="state-section">
        <h3>Feature Coming Soon Cards</h3>
        <div className="feature-cards-grid">
          <div className="feature-coming-soon-card">
            <div className="card-ribbon">Coming Soon</div>
            <div className="card-content">
              <div className="feature-icon-large">🎯</div>
              <h4>Smart Targeting</h4>
              <p>AI-powered customer segmentation and personalized offers based on behavior patterns.</p>
              <div className="availability"><span className="availability-label">Available in:</span><span className="availability-time">Q2 2024</span></div>
              <button className="btn btn-outline btn-disabled" disabled>Coming Soon</button>
            </div>
          </div>
          <div className="feature-coming-soon-card beta">
            <div className="card-ribbon beta-ribbon">Beta</div>
            <div className="card-content">
              <div className="feature-icon-large">🔄</div>
              <h4>Auto-Retry Payments</h4>
              <p>Intelligent payment retry system that recovers failed transactions automatically.</p>
              <div className="availability"><span className="availability-label">Beta access:</span><span className="availability-time">Available now</span></div>
              <button className="btn btn-primary" onClick={() => window.requestBetaAccess && window.requestBetaAccess()}>Request Beta Access</button>
            </div>
          </div>
          <div className="feature-coming-soon-card early-access">
            <div className="card-ribbon early-access-ribbon">Early Access</div>
            <div className="card-content">
              <div className="feature-icon-large">📱</div>
              <h4>Mobile App</h4>
              <p>Manage your business on the go with our new mobile application for iOS and Android.</p>
              <div className="availability"><span className="availability-label">Early access:</span><span className="availability-time">March 2024</span></div>
              <button className="btn btn-secondary" onClick={() => window.joinEarlyAccess && window.joinEarlyAccess()}>Join Early Access</button>
            </div>
          </div>
        </div>
      </div>

      {/* Launch Notification */}
      <div className="state-section">
        <h3>Launch Notification Modal</h3>
        <button className="btn btn-primary" onClick={() => window.showLaunchNotification && window.showLaunchNotification()}>Show Launch Notification</button>
        <div className="launch-notification-modal hidden" id="launch-notification">
          <div className="modal-overlay" onClick={() => window.closeLaunchNotification && window.closeLaunchNotification()}></div>
          <div className="modal-content">
            <div className="launch-celebration">
              <div className="celebration-animation">🎉</div>
              <h2>ThriveCart 3.0 is Live!</h2>
              <p>The wait is over! Experience the most powerful e-commerce platform with new AI features, lightning-fast performance, and seamless integrations.</p>
              <div className="launch-highlights">
                <div className="highlight-item"><span className="highlight-icon">✨</span><span>AI-powered optimization</span></div>
                <div className="highlight-item"><span className="highlight-icon">⚡</span><span>50% faster checkout</span></div>
                <div className="highlight-item"><span className="highlight-icon">📊</span><span>Advanced analytics dashboard</span></div>
              </div>
              <div className="launch-actions">
                <button className="btn btn-primary btn-large" onClick={() => window.exploreNewFeatures && window.exploreNewFeatures()}>Explore New Features</button>
                <button className="btn btn-outline" onClick={() => window.watchLaunchVideo && window.watchLaunchVideo()}>Watch Launch Video</button>
              </div>
              <div className="launch-offer"><p className="offer-text">🎁 <strong>Launch Special:</strong> 30% off your first month with ThriveCart 3.0</p><p className="offer-code">Use code: <span className="code">LAUNCH30</span></p></div>
            </div>
            <button className="modal-close" onClick={() => window.closeLaunchNotification && window.closeLaunchNotification()}>×</button>
          </div>
        </div>
      </div>
    </div>
  );
}


