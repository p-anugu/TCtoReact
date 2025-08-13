import React, { useCallback, useEffect, useRef, useState } from 'react';

// Simple product/feature tour + setup wizard demo matching index.html structure
export default function Onboarding() {
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [steps, setSteps] = useState([]);
  const spotlightRef = useRef(null);
  const tooltipRef = useRef(null);

  // Setup Wizard state
  const [wizardVisible, setWizardVisible] = useState(false);
  const [wizardStep, setWizardStep] = useState(2); // start at step 2 as in source

  const productSteps = [
    { target: '#tour-dashboard', title: 'Welcome to ThriveCart!', description: 'Let\'s take a quick tour to get you familiar with the main features.', position: 'bottom' },
    { target: '#tour-sidebar', title: 'Navigation Sidebar', description: 'Access all your main features from this sidebar.', position: 'right' },
    { target: '#tour-quick-actions', title: 'Quick Actions', description: 'Create products and view orders quickly from this panel.', position: 'top' },
    { target: '#tour-stats', title: 'Performance Stats', description: 'Monitor your revenue and order metrics in real-time.', position: 'top' },
    { target: '#tour-user-menu', title: 'User Menu', description: 'Access your profile, settings, and account options here.', position: 'bottom-left' },
  ];

  const featureSteps = [
    { target: '#tour-products', title: 'New Feature: Advanced Analytics', description: 'We\'ve added new analytics features to help you track performance better.', position: 'bottom' },
    { target: '#tour-recent-activity', title: 'Real-time Updates', description: 'See all your recent activity and updates in this new panel.', position: 'top' },
  ];

  const positionTooltip = useCallback((tooltip, target, position) => {
    if (!tooltip || !target) return;
    const rect = target.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    let left, top;
    switch (position) {
      case 'top':
        left = rect.left + rect.width / 2 - tooltipRect.width / 2;
        top = rect.top - tooltipRect.height - 16;
        break;
      case 'bottom':
        left = rect.left + rect.width / 2 - tooltipRect.width / 2;
        top = rect.bottom + 16;
        break;
      case 'left':
        left = rect.left - tooltipRect.width - 16;
        top = rect.top + rect.height / 2 - tooltipRect.height / 2;
        break;
      case 'right':
        left = rect.right + 16;
        top = rect.top + rect.height / 2 - tooltipRect.height / 2;
        break;
      case 'bottom-left':
        left = rect.left;
        top = rect.bottom + 16;
        break;
      default:
        left = rect.right + 16;
        top = rect.top;
    }
    left = Math.max(16, Math.min(left, window.innerWidth - tooltipRect.width - 16));
    top = Math.max(16, Math.min(top, window.innerHeight - tooltipRect.height - 16));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }, []);

  const showStep = useCallback((index) => {
    const step = steps[index];
    const target = step ? document.querySelector(step.target) : null;
    const spotlight = spotlightRef.current;
    const tooltip = tooltipRef.current;
    if (!step || !target || !spotlight || !tooltip) return;

    const rect = target.getBoundingClientRect();
    spotlight.style.left = `${rect.left - 8}px`;
    spotlight.style.top = `${rect.top - 8}px`;
    spotlight.style.width = `${rect.width + 16}px`;
    spotlight.style.height = `${rect.height + 16}px`;

    tooltip.querySelector('#tour-title').textContent = step.title;
    tooltip.querySelector('#tour-description').textContent = step.description;
    tooltip.querySelector('#tour-step-indicator').textContent = `${index + 1} of ${steps.length}`;
    const progress = ((index + 1) / steps.length) * 100;
    tooltip.querySelector('#tour-progress-fill').style.width = `${progress}%`;

    positionTooltip(tooltip, target, step.position);
  }, [steps, positionTooltip]);

  useEffect(() => {
    if (overlayVisible) showStep(stepIndex);
  }, [overlayVisible, stepIndex, showStep]);

  const startTour = useCallback((type) => {
    setSteps(type === 'feature' ? featureSteps : productSteps);
    setStepIndex(0);
    setOverlayVisible(true);
    setTimeout(() => {
      const overlay = document.getElementById('tour-overlay-react');
      overlay && overlay.classList.add('show');
    }, 10);
    window.showToast && window.showToast('info', type === 'feature' ? 'Feature Tour' : 'Product Tour', 'Use Next to proceed');
  }, []);

  const endTour = useCallback(() => {
    const overlay = document.getElementById('tour-overlay-react');
    overlay && overlay.classList.remove('show');
    setTimeout(() => setOverlayVisible(false), 300);
  }, []);

  return (
    <div className="onboarding-demo">
      <div className="demo-triggers">
        <button className="btn btn-primary" onClick={() => startTour('product')}>Start Product Tour</button>
        <button className="btn btn-secondary" onClick={() => startTour('feature')}>New Feature Tour</button>
        <button className="btn btn-primary" onClick={() => { setWizardStep(2); setWizardVisible(true); }}>Setup Wizard</button>
      </div>

      {/* Mock interface target anchors */}
      <div className="mock-interface" id="mock-interface">
        <div className="mock-header">
          <div className="mock-logo">ThriveCart</div>
          <div className="mock-nav">
            <span className="mock-nav-item" id="tour-dashboard">Dashboard</span>
            <span className="mock-nav-item" id="tour-products">Products</span>
            <span className="mock-nav-item" id="tour-analytics">Analytics</span>
            <span className="mock-nav-item" id="tour-settings">Settings</span>
          </div>
          <div className="mock-user" id="tour-user-menu">👤</div>
        </div>
        <div className="mock-content">
          <div className="mock-sidebar" id="tour-sidebar">
            <div className="mock-sidebar-item">📊 Overview</div>
            <div className="mock-sidebar-item">📈 Sales</div>
            <div className="mock-sidebar-item">👥 Customers</div>
            <div className="mock-sidebar-item">⚙️ Tools</div>
          </div>
          <div className="mock-main">
            <div className="mock-card" id="tour-quick-actions">
              <h3>Quick Actions</h3>
              <button className="mock-btn">Create Product</button>
              <button className="mock-btn">View Orders</button>
            </div>
            <div className="mock-card" id="tour-stats">
              <h3>Statistics</h3>
              <div className="mock-stat">Revenue: $12,345</div>
              <div className="mock-stat">Orders: 456</div>
            </div>
            <div className="mock-card" id="tour-recent-activity">
              <h3>Recent Activity</h3>
              <div className="mock-activity">New order from John</div>
              <div className="mock-activity">Product updated</div>
            </div>
          </div>
        </div>
      </div>

      {overlayVisible && (
        <div className="tour-overlay" id="tour-overlay-react" style={{ display: 'block' }}>
          <div className="tour-backdrop" />
          <div ref={spotlightRef} className="tour-spotlight" />
          <div ref={tooltipRef} className="tour-tooltip">
            <div className="tour-content">
              <div className="tour-header">
                <h4 className="tour-title" id="tour-title">Title</h4>
                <button className="tour-close" onClick={endTour} aria-label="Close tour">×</button>
              </div>
              <div className="tour-body">
                <p className="tour-description" id="tour-description">Description</p>
                <div className="tour-media" id="tour-media" style={{ display: 'none' }} />
              </div>
              <div className="tour-footer">
                <div className="tour-progress">
                  <span className="tour-step-indicator" id="tour-step-indicator">1 of N</span>
                  <div className="tour-progress-bar">
                    <div className="tour-progress-fill" id="tour-progress-fill" style={{ width: '0%' }} />
                  </div>
                </div>
                <div className="tour-actions">
                  <button className="btn btn-ghost" onClick={endTour}>Skip Tour</button>
                  <button className="btn btn-secondary" onClick={() => setStepIndex(i => Math.max(0, i - 1))} style={{ display: stepIndex > 0 ? 'block' : 'none' }}>← Back</button>
                  {stepIndex < steps.length - 1 ? (
                    <button className="btn btn-primary" onClick={() => setStepIndex(i => Math.min(steps.length - 1, i + 1))}>Next →</button>
                  ) : (
                    <button className="btn btn-primary" onClick={endTour}>Get Started</button>
                  )}
                </div>
              </div>
            </div>
            <div className="tour-arrow" id="tour-arrow" />
          </div>
        </div>
      )}

      {wizardVisible && (
        <div className="setup-wizard-overlay show" id="setup-wizard-overlay-react">
          <div className="setup-wizard-modal">
            <div className="wizard-header">
              <h3>Account Setup Wizard</h3>
              <div className="wizard-progress">
                <div className={`wizard-step ${wizardStep > 1 ? 'completed' : 'active'}`} data-step="1">
                  <div className="step-circle">{wizardStep > 1 ? '✓' : '1'}</div>
                  <span>Welcome</span>
                </div>
                <div className={`wizard-step ${wizardStep === 2 ? 'active' : wizardStep > 2 ? 'completed' : ''}`} data-step="2">
                  <div className="step-circle">2</div>
                  <span>Profile</span>
                </div>
                <div className={`wizard-step ${wizardStep === 3 ? 'active' : wizardStep > 3 ? 'completed' : ''}`} data-step="3">
                  <div className="step-circle">3</div>
                  <span>Preferences</span>
                </div>
                <div className={`wizard-step ${wizardStep === 4 ? 'active' : ''}`} data-step="4">
                  <div className="step-circle">4</div>
                  <span>Complete</span>
                </div>
              </div>
            </div>

            <div className="wizard-content">
              <div className={`wizard-step-content ${wizardStep === 1 ? 'active' : ''}`} data-step="1">
                <div className="wizard-welcome">
                  <div className="welcome-icon">🎉</div>
                  <h4>Welcome to ThriveCart!</h4>
                  <p>Let's get your account set up in just a few steps. This will only take a couple of minutes.</p>
                </div>
              </div>

              <div className={`wizard-step-content ${wizardStep === 2 ? 'active' : ''}`} data-step="2">
                <h4>Tell us about yourself</h4>
                <div className="wizard-form">
                  <div className="form-group">
                    <label htmlFor="wizard-name-react">Full Name</label>
                    <input type="text" id="wizard-name-react" className="form-control" placeholder="Your name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="wizard-business-react">Business Name</label>
                    <input type="text" id="wizard-business-react" className="form-control" placeholder="Your business name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="wizard-industry-react">Industry</label>
                    <select id="wizard-industry-react" className="form-control">
                      <option>Education & Training</option>
                      <option>Digital Marketing</option>
                      <option>Software & Technology</option>
                      <option>Health & Fitness</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className={`wizard-step-content ${wizardStep === 3 ? 'active' : ''}`} data-step="3">
                <h4>Set your preferences</h4>
                <div className="wizard-preferences">
                  <div className="preference-group">
                    <h5>Notification Settings</h5>
                    <label className="checkbox-option"><input type="checkbox" defaultChecked /><span>Email notifications for new orders</span></label>
                    <label className="checkbox-option"><input type="checkbox" defaultChecked /><span>Weekly performance reports</span></label>
                    <label className="checkbox-option"><input type="checkbox" /><span>Marketing tips and updates</span></label>
                  </div>
                  <div className="preference-group">
                    <h5>Dashboard Layout</h5>
                    <div className="layout-options">
                      <label className="layout-option">
                        <input type="radio" name="layout-react" value="compact" defaultChecked />
                        <div className="layout-preview compact">
                          <div className="layout-box"></div>
                          <div className="layout-box"></div>
                        </div>
                        <span>Compact</span>
                      </label>
                      <label className="layout-option">
                        <input type="radio" name="layout-react" value="detailed" />
                        <div className="layout-preview detailed">
                          <div className="layout-box large"></div>
                          <div className="layout-box"></div>
                        </div>
                        <span>Detailed</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`wizard-step-content ${wizardStep === 4 ? 'active' : ''}`} data-step="4">
                <div className="wizard-complete">
                  <div className="complete-icon">🚀</div>
                  <h4>You're all set!</h4>
                  <p>Your ThriveCart account is now configured and ready to use. Start creating your first product or explore the dashboard.</p>
                  <div className="next-steps">
                    <div className="next-step"><div className="step-icon">📦</div><div className="step-info"><strong>Create your first product</strong><span>Start selling in minutes</span></div></div>
                    <div className="next-step"><div className="step-icon">📊</div><div className="step-info"><strong>Explore analytics</strong><span>Track your performance</span></div></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="wizard-footer">
              <button className="btn btn-secondary" id="wizard-back-btn" onClick={() => setWizardStep(s => Math.max(1, s - 1))} style={{ display: wizardStep > 1 ? 'inline-flex' : 'none' }}>← Back</button>
              {wizardStep < 4 ? (
                <button className="btn btn-primary" id="wizard-next-btn" onClick={() => setWizardStep(s => Math.min(4, s + 1))}>{wizardStep === 1 ? 'Get Started' : 'Next'}</button>
              ) : (
                <button className="btn btn-primary" id="wizard-finish-btn" onClick={() => { setWizardVisible(false); window.showToast && window.showToast('success', 'Setup Complete', 'Your account is ready!'); }}>Complete Setup</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



