/*
  Charts demo wrapper
  - Shares period state between BarChart and LineChart.
  - Triggers a toast when switching periods, matching original behavior.
*/
import React, { useState, useCallback } from 'react';
import { chartData } from './chartData';
import BarChart from './BarChart';
import LineChart from './LineChart';
import "../../styles/design-tokens.css";
import "../../styles/base.css";
import "../../styles/components.css";

export default function Charts() {
  const [period, setPeriod] = useState('month');

  const handleChangePeriod = useCallback((p) => {
    setPeriod(p);
    if (typeof window !== 'undefined' && window.showToast) {
      const label = p === 'month' ? 'Month' : p === 'quarter' ? 'Quarter' : 'Year';
      window.showToast('success', 'Chart Updated', `Switched to ${label} view`);
    }
  }, []);

  const data = chartData[period];

  return (
    <div>
      <BarChart period={period} data={data} onChangePeriod={handleChangePeriod} />
      <LineChart period={period} data={data} onChangePeriod={handleChangePeriod} />
    </div>
  );
}
