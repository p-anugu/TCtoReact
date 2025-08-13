import React, { useEffect, useRef } from 'react';

function drawMiniChart(canvas, data, color) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  const padding = 10;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const valueRange = maxValue - minValue || 1;

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  data.forEach((value, index) => {
    const x = padding + (index / (data.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
    if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.globalAlpha = 0.1;
  ctx.fillStyle = color;
  ctx.lineTo(padding + chartWidth, padding + chartHeight);
  ctx.lineTo(padding, padding + chartHeight);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
}

function MiniChart({ title, value, change, changeType = 'positive', data, color, canvasId }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (canvasRef.current) {
      drawMiniChart(canvasRef.current, data, color);
    }
  }, [data, color]);
  return (
    <div className="mini-chart-card">
      <h4 className="mini-chart-title">{title}</h4>
      <div className="mini-chart-container">
        <canvas className="mini-chart" id={canvasId} ref={canvasRef} width={200} height={80} />
      </div>
      <div className="mini-chart-stats">
        <span className="stat-value">{value}</span>
        <span className={`stat-change ${changeType}`}>{change}</span>
      </div>
    </div>
  );
}

export default function MiniCharts() {
  return (
    <div className="mini-charts-grid">
      <MiniChart
        title="Website Traffic"
        value="12.5K"
        change="+5.2%"
        changeType="positive"
        data={[25, 30, 35, 40, 45, 50, 48, 52, 55, 60]}
        color="#00C8C8"
        canvasId="traffic-chart"
      />
      <MiniChart
        title="Sales Performance"
        value="$48.2K"
        change="+12.8%"
        changeType="positive"
        data={[20, 25, 30, 28, 35, 40, 45, 50, 55, 60]}
        color="#22c55e"
        canvasId="sales-chart"
      />
      <MiniChart
        title="Bounce Rate"
        value="42.3%"
        change="+2.1%"
        changeType="negative"
        data={[60, 55, 50, 52, 48, 45, 40, 42, 38, 35]}
        color="#ef4444"
        canvasId="bounce-chart"
      />
    </div>
  );
}


