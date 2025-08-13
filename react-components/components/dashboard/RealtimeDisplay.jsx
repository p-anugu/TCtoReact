import React, { useEffect, useRef, useState } from 'react';

function formatNumber(num) {
  return num.toLocaleString();
}

function formatCurrency(num) {
  return '$' + num.toLocaleString();
}

export default function RealtimeDisplay() {
  const [activeUsers, setActiveUsers] = useState(1247);
  const [pageViews, setPageViews] = useState(8932);
  const [salesToday, setSalesToday] = useState(12847);
  const [serverLoad, setServerLoad] = useState(67);
  const [activity, setActivity] = useState([
    { time: '2 min ago', text: 'New user registration from New York' },
    { time: '3 min ago', text: '$149 sale - ThriveCart Pro plan' },
    { time: '5 min ago', text: 'API endpoint /checkout accessed 245 times' },
    { time: '7 min ago', text: 'System backup completed successfully' },
  ]);

  const intervalRef = useRef(null);

  useEffect(() => {
    function update() {
      // Active users ±0..25 but not below 1000
      setActiveUsers(prev => {
        const change = Math.floor(Math.random() * 50) - 25;
        return Math.max(1000, prev + change);
      });

      // Page views +50..+250
      setPageViews(prev => prev + (Math.floor(Math.random() * 200) + 50));

      // Sales +100..+600
      setSalesToday(prev => prev + (Math.floor(Math.random() * 500) + 100));

      // Server load ±0..5, clamp 0..100
      setServerLoad(prev => Math.max(0, Math.min(100, prev + (Math.floor(Math.random() * 10) - 5))));

      // Activity feed
      const pool = [
        'New user registration from California',
        '$97 sale - ThriveCart Basic plan',
        'API endpoint /products accessed 156 times',
        'Email campaign sent to 2,847 subscribers',
        'Database maintenance completed',
        'New affiliate signup from Texas',
        '$297 sale - ThriveCart Pro plan',
        'Security scan completed successfully',
      ];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setActivity(prev => {
        const next = [{ time: 'Just now', text: pick }, ...prev];
        // Recompute timestamps for items after the first
        const trimmed = next.slice(0, 4).map((item, idx) => idx === 0 ? item : { ...item, time: `${idx + 1} min ago` });
        return trimmed;
      });
    }

    intervalRef.current = setInterval(update, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  return (
    <div className="realtime-dashboard">
      <div className="realtime-header">
        <h3 className="realtime-title">Live Analytics</h3>
        <div className="realtime-indicator">
          <span className="live-dot"></span>
          Live
        </div>
      </div>

      <div className="realtime-metrics">
        <div className="realtime-metric">
          <div className="metric-label">Active Users</div>
          <div className="metric-value" id="active-users">{formatNumber(activeUsers)}</div>
          <div className="metric-change positive">+23 in last 5 min</div>
        </div>

        <div className="realtime-metric">
          <div className="metric-label">Page Views</div>
          <div className="metric-value" id="page-views">{formatNumber(pageViews)}</div>
          <div className="metric-change positive">+156 in last 5 min</div>
        </div>

        <div className="realtime-metric">
          <div className="metric-label">Sales Today</div>
          <div className="metric-value" id="sales-today">{formatCurrency(salesToday)}</div>
          <div className="metric-change positive">+$284 in last 5 min</div>
        </div>

        <div className="realtime-metric">
          <div className="metric-label">Server Load</div>
          <div className="metric-value" id="server-load">{serverLoad}%</div>
          <div className="metric-change neutral">Stable</div>
        </div>
      </div>

      <div className="realtime-activity">
        <h4 className="activity-title">Recent Activity</h4>
        <div className="activity-feed" id="activity-feed">
          {activity.map((item, idx) => (
            <div key={idx} className="activity-item">
              <span className="activity-time">{item.time}</span>
              <span className="activity-text">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


