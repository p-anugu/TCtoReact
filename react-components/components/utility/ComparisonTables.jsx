import React from 'react';

export default function ComparisonTables() {
  return (
    <div className="comparison-demo" style={{ display: 'grid', gap: 'var(--space-6)' }}>
      <section className="comparison-section">
        <h3>Pricing Plans Comparison</h3>
        <div className="comparison-table">
          <div className="comparison-header">
            <div className="comparison-title">
              <h4>Choose Your Plan</h4>
              <p>Select the perfect plan for your business needs</p>
            </div>
          </div>
          <div className="comparison-columns">
            <Plan name="Starter" price="$29" desc="Perfect for small businesses getting started" features={[['Up to 1,000 customers', true],['5 products', true],['Basic analytics', true],['Email support', true],['Advanced analytics', false],['API access', false],['Priority support', false]]} cta={<button className="btn btn-outline btn-full-width">Get Started</button>} />
            <Plan featured badgeText="Most Popular" name="Professional" price="$79" desc="Ideal for growing businesses with advanced needs" features={[['Up to 10,000 customers', true],['Unlimited products', true],['Advanced analytics', true],['Priority email support', true],['API access', true],['Custom integrations', true],['White-label solution', null]]} cta={<button className="btn btn-primary btn-full-width">Choose Professional</button>} />
            <Plan name="Enterprise" price="$199" desc="Complete solution for large organizations" features={[['Unlimited customers', true],['Unlimited products', true],['Premium analytics', true],['24/7 phone support', true],['Full API access', true],['White-label solution', true],['Dedicated account manager', true]]} cta={<button className="btn btn-secondary btn-full-width">Contact Sales</button>} />
          </div>
        </div>
      </section>
    </div>
  );
}

function Plan({ name, price, desc, features, cta, featured = false, badgeText = 'Most Popular' }) {
  return (
    <div className={`comparison-column${featured ? ' comparison-column-featured' : ''}`}>
      {featured && <div className="comparison-badge">{badgeText}</div>}
      <div className="comparison-column-header">
        <h3 className="plan-name">{name}</h3>
        <div className="plan-price"><span className="price-amount">{price}</span><span className="price-period">/month</span></div>
        <p className="plan-description">{desc}</p>
      </div>
      <div className="comparison-features">
        {features.map(([text, available], i) => (
          <div key={i} className={`feature-item ${available === false ? 'feature-unavailable' : ''}`}>
            <span className="feature-icon">{available ? '✓' : available === false ? '✗' : '~'}</span>
            <span className="feature-text">{text}</span>
          </div>
        ))}
      </div>
      <div className="comparison-action">{cta}</div>
    </div>
  );
}


