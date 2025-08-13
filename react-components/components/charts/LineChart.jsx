/*
  LineChart component
  - Uses CSS classes: `chart-container`, `chart-header`, `chart-title`, `chart-controls`, `line-chart`, `chart-line`, `chart-area`, `data-point`.
*/
import React, { useEffect, useState } from 'react';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function LineChart({ period, data, onChangePeriod }) {
  const [pointsVisible, setPointsVisible] = useState(false);
  // Re-trigger the line animation when period changes by keying the path
  useEffect(() => {
    setPointsVisible(false);
    const t = setTimeout(() => setPointsVisible(true), 50);
    return () => clearTimeout(t);
  }, [period]);

  const lp = data.lineChart;

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">User Growth Trend</h3>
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

      <div className="line-chart">
        <svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid meet" id="line-chart-svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: 'var(--primary-turquoise)', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: 'var(--primary-deep-blue)', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--primary-turquoise)', stopOpacity: 0.2 }} />
              <stop offset="100%" style={{ stopColor: 'var(--primary-turquoise)', stopOpacity: 0.05 }} />
            </linearGradient>
          </defs>
          <g className="chart-grid" stroke="#f0f0f0" strokeWidth="1" opacity="0.5">
            <line x1="0" y1="30" x2="300" y2="30" />
            <line x1="0" y1="60" x2="300" y2="60" />
            <line x1="0" y1="90" x2="300" y2="90" />
            <line x1="0" y1="120" x2="300" y2="120" />
            <line x1="0" y1="150" x2="300" y2="150" />
          </g>

          <path className="chart-area" fill="url(#areaGradient)" d={lp.areaPath} />
          {/* Key the line to force re-mount for CSS animation */}
          <path key={`line-${period}-${lp.path}`} className="chart-line" stroke="url(#lineGradient)" d={lp.path} />

          {lp.points.map((pt, i) => (
            <circle
              key={`pt-${period}-${i}`}
              cx={pt.x}
              cy={pt.y}
              r="4"
              className="data-point"
              style={{ opacity: pointsVisible ? 1 : 0, transition: 'opacity 0.3s ease', transitionDelay: `${i * 0.15}s` }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
