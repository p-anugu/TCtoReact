/*
  BarChart component
  - Uses global CSS classes: `chart-container`, `chart-header`, `chart-title`, `chart-controls`, `chart-control-btn`, `bar-chart`, `bar`, `bar-value`, `bar-label`.
  - Visuals match the original by relying on styles/components.css.
*/
import React, { useEffect, useState } from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function BarChart({ period, data, onChangePeriod }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, [period]);

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title" id="revenue-chart-title">
          {period === 'month' ? 'Revenue by Month' : period === 'quarter' ? 'Revenue by Quarter' : 'Revenue by Year'}
        </h3>
        <div className="chart-controls">
          {['month','quarter','year'].map(p => (
            <button
              key={p}
              className={`chart-control-btn ${period === p ? 'active' : ''}`}
              onClick={() => onChangePeriod(p)}
            >
              {p === 'month' ? 'Month' : p === 'quarter' ? 'Quarter' : 'Year'}
            </button>
          ))}
        </div>
      </div>

      <div className="bar-chart">
        {data.barChart.map((item, index) => (
          <div
            key={`${item.label}-${period}`}
            className={`bar ${mounted ? 'animated' : ''}`}
            style={{ height: item.height, animationDelay: `${index * 0.1}s` }}
            title={`$${item.value}K`}
          >
            <div className="bar-value">${item.value}K</div>
            <div className="bar-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
