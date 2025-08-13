import React, { useMemo } from "react";
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export function SingleRange({ label = 'Price Range', min = 0, max = 100, value, onChange }) {
  const [internal, setInternal] = React.useState(value ?? 45);
  const current = value ?? internal;
  const percent = useMemo(() => ((current - min) / (max - min)) * 100, [current, min, max]);

  const handle = (e) => {
    const v = Number(e.target.value);
    setInternal(v);
    onChange?.(v);
  };

  return (
    <div className="slider-container">
      <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-medium)' }}>
        {label}: ${current}
      </label>
      <div className="single-slider">
        <div className="range-track">
          <div className="range-fill single-fill" style={{ width: `${percent}%` }} />
        </div>
        <input type="range" className="range-input" min={min} max={max} value={current} onChange={handle} />
      </div>
    </div>
  );
}

function toDayLabel(v, min, max) {
  // Map [min,max] → [1,31]
  const day = Math.min(31, Math.max(1, Math.round(((v - min) / (max - min)) * 30) + 1));
  return `Jan ${day}`;
}

export function DoubleRange({ label = 'Date Range', min = 0, max = 100, start = 0, end = 100, onChange }) {
  const [from, setFrom] = React.useState(start);
  const [to, setTo] = React.useState(end);

  const left = useMemo(() => (Math.min(from, to) - min) / (max - min) * 100, [from, to, min, max]);
  const right = useMemo(() => (Math.max(from, to) - min) / (max - min) * 100, [from, to, min, max]);

  const handleStart = (e) => {
    const v = Number(e.target.value);
    setFrom(v);
    onChange?.({ start: v, end: to });
  };
  const handleEnd = (e) => {
    const v = Number(e.target.value);
    setTo(v);
    onChange?.({ start: from, end: v });
  };

  const a = Math.min(from, to);
  const b = Math.max(from, to);

  return (
    <div className="slider-container">
      <label style={{ display: 'block', marginBottom: 'var(--space-2)', fontWeight: 'var(--font-medium)' }}>
        {label}: {toDayLabel(a, min, max)} - {toDayLabel(b, min, max)}
      </label>
      <div className="range-slider">
        <div className="range-track">
          <div className="range-fill" style={{ left: `${left}%`, width: `${right - left}%` }} />
        </div>
        <input type="range" className="range-input" min={min} max={max} value={from} onChange={handleStart} />
        <input type="range" className="range-input" min={min} max={max} value={to} onChange={handleEnd} />
      </div>
    </div>
  );
}
