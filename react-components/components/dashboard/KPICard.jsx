/*
  KPI Cards with Trends
  - Uses global classes: `kpi-grid`, `kpi-card`, `kpi-header`, `kpi-icon` variants,
    `kpi-trend` (+positive/negative), `trend-arrow`, `trend-value`,
    `kpi-content`, `kpi-title`, `kpi-value`, `kpi-subtitle`, `kpi-sparkline`, `sparkline`.
*/
import React from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

function Sparkline({ points, stroke }) {
  return (
    <svg className="sparkline" viewBox="0 0 100 20">
      <polyline points={points} stroke={stroke} strokeWidth="2" fill="none" />
    </svg>
  );
}

export function KPICard({ icon, iconClass, title, value, subtitle, trendDir = 'positive', trendValue = '+0%', sparklinePoints = '0,10 100,10', sparklineColor = 'var(--success)' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <div className={`kpi-icon ${iconClass}`}>{icon}</div>
        <div className={`kpi-trend ${trendDir}`}>
          <span className="trend-arrow">{trendDir === 'positive' ? '↗' : '↘'}</span>
          <span className="trend-value">{trendValue}</span>
        </div>
      </div>
      <div className="kpi-content">
        <h3 className="kpi-title">{title}</h3>
        <div className="kpi-value">{value}</div>
        <div className="kpi-subtitle">{subtitle}</div>
      </div>
      <div className="kpi-sparkline">
        <Sparkline points={sparklinePoints} stroke={sparklineColor} />
      </div>
    </div>
  );
}

export default function KPIGrid() {
  return (
    <div className="kpi-grid">
      <KPICard
        icon="💰"
        iconClass="revenue"
        title="Total Revenue"
        value="$284,593"
        subtitle="vs last month: $253,249"
        trendDir="positive"
        trendValue="+12.5%"
        sparklinePoints="0,15 20,12 40,8 60,10 80,6 100,4"
        sparklineColor="var(--success)"
      />
      <KPICard
        icon="👥"
        iconClass="users"
        title="Active Users"
        value="14,293"
        subtitle="vs last month: 13,212"
        trendDir="positive"
        trendValue="+8.2%"
        sparklinePoints="0,12 20,14 40,11 60,9 80,7 100,5"
        sparklineColor="var(--success)"
      />
      <KPICard
        icon="📈"
        iconClass="conversion"
        title="Conversion Rate"
        value="3.84%"
        subtitle="vs last month: 3.92%"
        trendDir="negative"
        trendValue="-2.1%"
        sparklinePoints="0,8 20,7 40,9 60,12 80,14 100,16"
        sparklineColor="var(--error)"
      />
      <KPICard
        icon="🛒"
        iconClass="orders"
        title="Total Orders"
        value="2,847"
        subtitle="vs last month: 2,461"
        trendDir="positive"
        trendValue="+15.7%"
        sparklinePoints="0,18 20,16 40,13 60,10 80,8 100,6"
        sparklineColor="var(--success)"
      />
    </div>
  );
}
