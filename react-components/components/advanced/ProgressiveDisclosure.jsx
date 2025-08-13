import React, { useMemo, useState } from 'react';

export default function ProgressiveDisclosure() {
  const totalSteps = 4;
  const [currentStep, setCurrentStep] = useState(1);
  const [expandedTags, setExpandedTags] = useState(false);
  const [expandedPayment, setExpandedPayment] = useState(false);
  const [pricingModel, setPricingModel] = useState('one-time');

  const stepClasses = (idx) => {
    const step = idx + 1;
    return `progress-step${step === currentStep ? ' active' : ''}${step < currentStep ? ' completed' : ''}`;
  };

  function validateStep() {
    if (currentStep === 1) {
      const nameInput = document.getElementById('pd-product-name');
      if (nameInput && !nameInput.value.trim()) {
        window.showToast && window.showToast('error', 'Validation Error', 'Please enter a product name');
        nameInput.focus();
        return false;
      }
    }
    return true;
  }

  function next() {
    if (!validateStep()) return;
    const nextStep = Math.min(currentStep + 1, totalSteps);
    setCurrentStep(nextStep);
    window.showToast && window.showToast('success', 'Step Complete', `Moved to step ${nextStep} of ${totalSteps}`);
  }

  function prev() {
    const prevStep = Math.max(currentStep - 1, 1);
    setCurrentStep(prevStep);
    window.showToast && window.showToast('info', 'Step Navigation', `Returned to step ${prevStep} of ${totalSteps}`);
  }

  function submit(e) {
    e.preventDefault();
    if (!validateStep()) return;
    window.showToast && window.showToast('success', 'Form Submitted', 'Product created successfully!');
    setTimeout(() => {
      setCurrentStep(1);
      setExpandedTags(false);
      setExpandedPayment(false);
      setPricingModel('one-time');
      const form = document.getElementById('pd-progressive-form');
      form && form.reset();
    }, 800);
  }

  const reviewData = useMemo(() => {
    const name = document.getElementById('pd-product-name')?.value || '--';
    const category = document.getElementById('pd-product-category')?.value || '--';
    let price = '--';
    if (pricingModel === 'one-time') {
      const p = document.getElementById('pd-product-price')?.value;
      price = p ? `$${p}` : '--';
    } else if (pricingModel === 'subscription') {
      const sp = document.getElementById('pd-subscription-price')?.value;
      const cycle = document.getElementById('pd-billing-cycle')?.value || 'Monthly';
      price = sp ? `$${sp}/${cycle.toLowerCase()}` : '--';
    } else {
      price = 'Free';
    }
    return { name, category, price, pricingModel };
  }, [pricingModel, currentStep]);

  return (
    <div className="progressive-disclosure-demo">
      <div className="progressive-form-container">
        <div className="progressive-form-header">
          <h3>Create Product</h3>
          <div className="progress-indicator">
            {[0,1,2,3].map((i) => (
              <div key={i} className={stepClasses(i)} data-step={i+1}>
                <div className="step-number">{i+1}</div>
                <div className="step-label">{['Basic Info','Pricing','Advanced','Review'][i]}</div>
              </div>
            ))}
          </div>
        </div>

        <form className="progressive-form" id="pd-progressive-form" onSubmit={submit}>
          {/* Step 1: Basic Info */}
          <div className={`form-step${currentStep === 1 ? ' active' : ''}`} data-step="1">
            <div className="step-content">
              <h4 className="step-title">Basic Information</h4>
              <p className="step-description">Let's start with the essential details about your product.</p>

              <div className="form-group">
                <label htmlFor="pd-product-name">Product Name *</label>
                <input id="pd-product-name" type="text" className="form-control" placeholder="Enter product name" required />
              </div>

              <div className="form-group">
                <label htmlFor="pd-product-category">Category</label>
                <select id="pd-product-category" className="form-control">
                  <option>Digital Course</option>
                  <option>E-book</option>
                  <option>Software</option>
                  <option>Membership</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="pd-product-description">Description</label>
                <textarea id="pd-product-description" className="form-control" rows="3" placeholder="Describe your product..." />
              </div>

              <div className="expandable-section">
                <button type="button" className={`expand-trigger${expandedTags ? ' expanded' : ''}`} onClick={() => setExpandedTags(v => !v)}>
                  <span className="expand-icon">▶</span>
                  <span className="expand-text">Add tags and categories</span>
                </button>
                <div className={`expandable-content${expandedTags ? ' expanded' : ''}`}>
                  <div className="form-group">
                    <label htmlFor="pd-product-tags">Tags</label>
                    <input type="text" id="pd-product-tags" className="form-control" placeholder="Add tags separated by commas" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="pd-product-subcategory">Subcategory</label>
                    <select id="pd-product-subcategory" className="form-control">
                      <option>Business</option>
                      <option>Marketing</option>
                      <option>Technology</option>
                      <option>Design</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Pricing */}
          <div className={`form-step${currentStep === 2 ? ' active' : ''}`} data-step="2">
            <div className="step-content">
              <h4 className="step-title">Pricing & Payment</h4>
              <p className="step-description">Configure your pricing strategy and payment options.</p>

              <div className="form-group">
                <label>Pricing Model</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input type="radio" name="pricing-model" value="one-time" checked={pricingModel==='one-time'} onChange={() => setPricingModel('one-time')} />
                    <span>One-time Payment</span>
                  </label>
                  <label className="radio-option">
                    <input type="radio" name="pricing-model" value="subscription" checked={pricingModel==='subscription'} onChange={() => setPricingModel('subscription')} />
                    <span>Subscription</span>
                  </label>
                  <label className="radio-option">
                    <input type="radio" name="pricing-model" value="free" checked={pricingModel==='free'} onChange={() => setPricingModel('free')} />
                    <span>Free</span>
                  </label>
                </div>
              </div>

              {pricingModel === 'one-time' && (
                <div className="pricing-options" id="pd-one-time-pricing">
                  <div className="form-group">
                    <label htmlFor="pd-product-price">Price *</label>
                    <div className="input-group">
                      <span className="input-prefix">$</span>
                      <input type="number" id="pd-product-price" className="form-control" placeholder="99.00" step="0.01" />
                    </div>
                  </div>
                </div>
              )}

              {pricingModel === 'subscription' && (
                <div className="pricing-options" id="pd-subscription-pricing">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="pd-subscription-price">Monthly Price *</label>
                      <div className="input-group">
                        <span className="input-prefix">$</span>
                        <input type="number" id="pd-subscription-price" className="form-control" placeholder="29.00" step="0.01" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="pd-billing-cycle">Billing Cycle</label>
                      <select id="pd-billing-cycle" className="form-control">
                        <option>Monthly</option>
                        <option>Quarterly</option>
                        <option>Yearly</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              <div className="expandable-section">
                <button type="button" className={`expand-trigger${expandedPayment ? ' expanded' : ''}`} onClick={() => setExpandedPayment(v => !v)}>
                  <span className="expand-icon">▶</span>
                  <span className="expand-text">Payment & discount options</span>
                </button>
                <div className={`expandable-content${expandedPayment ? ' expanded' : ''}`}>
                  <div className="form-group">
                    <label className="checkbox-option">
                      <input type="checkbox" id="pd-enable-coupons" />
                      <span>Enable coupon codes</span>
                    </label>
                  </div>
                  <div className="form-group">
                    <label className="checkbox-option">
                      <input type="checkbox" id="pd-enable-trial" />
                      <span>Offer free trial</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Advanced Options */}
          <div className={`form-step${currentStep === 3 ? ' active' : ''}`} data-step="3">
            <div className="step-content">
              <h4 className="step-title">Advanced Options</h4>
              <p className="step-description">Fine-tune your product settings and delivery options.</p>

              <div className="accordion-sections">
                <Accordion title="Delivery Settings">
                  <div className="form-group">
                    <label htmlFor="pd-delivery-method">Delivery Method</label>
                    <select id="pd-delivery-method" className="form-control">
                      <option>Instant Access</option>
                      <option>Email Delivery</option>
                      <option>Physical Shipping</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="pd-access-duration">Access Duration</label>
                    <select id="pd-access-duration" className="form-control">
                      <option>Lifetime</option>
                      <option>1 Year</option>
                      <option>6 Months</option>
                      <option>Custom</option>
                    </select>
                  </div>
                </Accordion>

                <Accordion title="SEO & Marketing">
                  <div className="form-group">
                    <label htmlFor="pd-meta-title">Meta Title</label>
                    <input type="text" id="pd-meta-title" className="form-control" placeholder="SEO-friendly title" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="pd-meta-description">Meta Description</label>
                    <textarea id="pd-meta-description" className="form-control" rows="2" placeholder="Brief description for search engines" />
                  </div>
                </Accordion>
              </div>
            </div>
          </div>

          {/* Step 4: Review */}
          <div className={`form-step${currentStep === 4 ? ' active' : ''}`} data-step="4">
            <div className="step-content">
              <h4 className="step-title">Review & Publish</h4>
              <p className="step-description">Review your product details before publishing.</p>

              <div className="review-sections">
                <div className="review-section">
                  <h5>Basic Information</h5>
                  <div className="review-item"><span className="review-label">Product Name:</span><span className="review-value">{reviewData.name}</span></div>
                  <div className="review-item"><span className="review-label">Category:</span><span className="review-value">{reviewData.category}</span></div>
                </div>
                <div className="review-section">
                  <h5>Pricing</h5>
                  <div className="review-item"><span className="review-label">Model:</span><span className="review-value">{reviewData.pricingModel.replace('-', ' ')}</span></div>
                  <div className="review-item"><span className="review-label">Price:</span><span className="review-value">{reviewData.price}</span></div>
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-option">
                  <input type="checkbox" id="pd-terms-agreement" required />
                  <span>I agree to the terms and conditions</span>
                </label>
              </div>
            </div>
          </div>

          <div className="form-navigation">
            <button type="button" className="btn btn-secondary" onClick={prev} style={{ display: currentStep > 1 ? 'block' : 'none' }}>← Previous</button>
            {currentStep < totalSteps && (
              <button type="button" className="btn btn-primary" onClick={next}>Next →</button>
            )}
            {currentStep === totalSteps && (
              <button type="submit" className="btn btn-primary">Create Product</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="accordion-section">
      <button type="button" className={`accordion-trigger${open ? ' expanded' : ''}`} onClick={() => setOpen(v => !v)}>
        <span className="accordion-title">{title}</span>
        <span className="accordion-icon">▼</span>
      </button>
      <div className={`accordion-content${open ? ' expanded' : ''}`}>{children}</div>
    </div>
  );
}



