/*
  Billing & Subscription Components
  - Mirrors original subscription plans, current subscription overview, usage tracking, and billing history.
  - Uses CSS classes defined in styles/components.css for exact visuals.
*/
import React from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

function PlanCard({ variant, badge, icon, name, description, price, features, cta, onClick }) {
  return (
    <div className={`plan-card ${variant || ''}`}>
      {badge && <div className="plan-badge">{badge}</div>}
      <div className="plan-header">
        <div className="plan-icon">{icon}</div>
        <h4 className="plan-name">{name}</h4>
        <p className="plan-description">{description}</p>
      </div>
      <div className="plan-price">
        <span className="price-amount">${price}</span>
        <span className="price-period">/month</span>
      </div>
      <div className="plan-features">
        {features.map((f, i) => (
          <div key={i} className="feature">{f}</div>
        ))}
      </div>
      <button className={`btn ${variant === 'pro popular' ? 'btn-primary' : 'btn-secondary'} btn-full`} onClick={onClick}>{cta}</button>
    </div>
  );
}

function SubscriptionOverview() {
  const manage = () => window.showToast && window.showToast('info','Manage Billing','Opening billing management interface...');
  const upgrade = () => window.showToast && window.showToast('info','Upgrade Plan','Opening plan selection...');

  return (
    <div className="subscription-overview">
      <div className="subscription-header">
        <div className="subscription-info">
          <h4 className="subscription-name">Basic Plan</h4>
          <p className="subscription-status active">Active Subscription</p>
        </div>
        <div className="subscription-actions">
          <button className="btn btn-secondary" onClick={manage}>Manage Billing</button>
          <button className="btn btn-primary" onClick={upgrade}>Upgrade Plan</button>
        </div>
      </div>

      <div className="subscription-details">
        <div className="detail-item">
          <span className="detail-label">Next billing date:</span>
          <span className="detail-value">January 15, 2024</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Amount:</span>
          <span className="detail-value">$29.00/month</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Payment method:</span>
          <span className="detail-value">
            <span className="payment-method"><span className="card-icon">💳</span> •••• •••• •••• 4242</span>
          </span>
        </div>
      </div>

      <div className="usage-tracking">
        <h5 className="usage-title">Usage This Month</h5>
        <div className="usage-bars">
          <div className="usage-item">
            <div className="usage-info">
              <span className="usage-label">Users</span>
              <span className="usage-values">3 / 5</span>
            </div>
            <div className="usage-bar"><div className="usage-progress" style={{ width: '60%' }} /></div>
          </div>
          <div className="usage-item">
            <div className="usage-info">
              <span className="usage-label">Storage</span>
              <span className="usage-values">6.2GB / 10GB</span>
            </div>
            <div className="usage-bar"><div className="usage-progress" style={{ width: '62%' }} /></div>
          </div>
          <div className="usage-item">
            <div className="usage-info">
              <span className="usage-label">API Calls</span>
              <span className="usage-values">8,450 / 10,000</span>
            </div>
            <div className="usage-bar warning"><div className="usage-progress" style={{ width: '84.5%' }} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BillingHistory() {
  const downloadAll = () => window.showToast && window.showToast('success','Download Started','Downloading all invoices...');
  const download = (id) => window.showToast && window.showToast('success','Download Started',`Downloading invoice ${id}...`);
  const retry = (id) => window.showToast && window.showToast('info','Payment Retry',`Retrying payment for invoice ${id}...`);

  const invoices = [
    { id: 'inv_001', date: 'Dec 15, 2023', desc: 'Basic Plan - Monthly', amount: '$29.00', status: 'paid' },
    { id: 'inv_002', date: 'Nov 15, 2023', desc: 'Basic Plan - Monthly', amount: '$29.00', status: 'paid' },
    { id: 'inv_003', date: 'Oct 15, 2023', desc: 'Basic Plan - Monthly', amount: '$29.00', status: 'paid' },
    { id: 'inv_004', date: 'Sep 15, 2023', desc: 'Basic Plan - Monthly', amount: '$29.00', status: 'failed' },
  ];

  return (
    <div className="billing-history">
      <div className="history-header">
        <h5 className="history-title">Recent Invoices</h5>
        <button className="btn btn-ghost btn-sm" onClick={downloadAll}>Download All</button>
      </div>
      <div className="invoice-list">
        {invoices.map(inv => (
          <div key={inv.id} className="invoice-item">
            <div className="invoice-info">
              <span className="invoice-date">{inv.date}</span>
              <span className="invoice-description">{inv.desc}</span>
            </div>
            <div className="invoice-amount">{inv.amount}</div>
            <div className={`invoice-status ${inv.status}`}>{inv.status === 'paid' ? 'Paid' : 'Failed'}</div>
            <div className="invoice-actions">
              {inv.status === 'paid' ? (
                <button className="btn btn-ghost btn-sm" onClick={() => download(inv.id)}>Download</button>
              ) : (
                <button className="btn btn-primary btn-sm" onClick={() => retry(inv.id)}>Retry Payment</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Billing() {
  return (
    <div className="billing-examples">
      {/* Subscription Plans */}
      <div className="billing-demo">
        <h3 className="demo-title">Subscription Plans</h3>
        <div className="subscription-plans">
          <PlanCard
            variant="basic"
            icon="🚀"
            name="Basic"
            description="Perfect for getting started"
            price={29}
            features={["✅ Up to 5 users","✅ 10GB storage","✅ Email support","❌ Advanced analytics","❌ Custom integrations"]}
            cta="Current Plan"
            onClick={() => window.showToast && window.showToast('info','Current Plan','You are on the Basic plan')}
          />
          <PlanCard
            variant="pro popular"
            badge="Most Popular"
            icon="⚡"
            name="Pro"
            description="Best for growing teams"
            price={79}
            features={["✅ Up to 25 users","✅ 100GB storage","✅ Priority support","✅ Advanced analytics","❌ Custom integrations"]}
            cta="Upgrade to Pro"
            onClick={() => window.showToast && window.showToast('success','Plan Upgrade','Upgrading to pro plan...')}
          />
          <PlanCard
            variant="enterprise"
            icon="🏢"
            name="Enterprise"
            description="For large organizations"
            price={199}
            features={["✅ Unlimited users","✅ 1TB storage","✅ 24/7 phone support","✅ Advanced analytics","✅ Custom integrations"]}
            cta="Contact Sales"
            onClick={() => window.showToast && window.showToast('info','Contact Sales','Opening sales contact form...')}
          />
        </div>
      </div>

      {/* Current Subscription */}
      <div className="billing-demo">
        <h3 className="demo-title">Current Subscription</h3>
        <SubscriptionOverview />
      </div>

      {/* Billing History */}
      <div className="billing-demo">
        <h3 className="demo-title">Billing History</h3>
        <BillingHistory />
      </div>
    </div>
  );
}
