import React, { useMemo, useState } from 'react';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'cpu',
    category: 'important',
    unread: true,
    important: true,
    icon: '⚠️',
    iconClass: 'error',
    title: 'High CPU Usage Alert',
    text: 'Server load has exceeded 85% for the last 10 minutes',
    time: '5 minutes ago',
    actions: [
      { key: 'investigate', label: 'Investigate', primary: true },
      { key: 'dismiss', label: 'Dismiss' },
    ],
  },
  {
    id: 'sale',
    category: 'sales',
    unread: true,
    important: false,
    icon: '💰',
    iconClass: 'success',
    title: 'New Sale',
    text: 'John Doe purchased ThriveCart Pro for $149',
    time: '12 minutes ago',
    actions: [
      { key: 'view', label: 'View Order' },
      { key: 'dismiss', label: 'Dismiss' },
    ],
  },
  {
    id: 'signup',
    category: 'users',
    unread: true,
    important: false,
    icon: '👤',
    iconClass: 'info',
    title: 'New User Registration',
    text: 'Sarah Wilson signed up from the pricing page',
    time: '18 minutes ago',
    actions: [
      { key: 'view', label: 'View Profile' },
      { key: 'dismiss', label: 'Dismiss' },
    ],
  },
  {
    id: 'maintenance',
    category: 'system',
    unread: false,
    important: false,
    icon: '🔧',
    iconClass: 'info',
    title: 'System Maintenance Complete',
    text: 'Scheduled maintenance finished successfully',
    time: '2 hours ago',
    actions: [
      { key: 'dismiss', label: 'Dismiss' },
    ],
  },
  {
    id: 'report',
    category: 'analytics',
    unread: false,
    important: false,
    icon: '📊',
    iconClass: 'info',
    title: 'Weekly Report Available',
    text: 'Your analytics report for this week is ready',
    time: '1 day ago',
    actions: [
      { key: 'download', label: 'Download' },
      { key: 'dismiss', label: 'Dismiss' },
    ],
  },
];

export default function NotificationCenter() {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const unreadCount = useMemo(() => items.filter(n => n.unread).length, [items]);

  const visibleItems = useMemo(() => {
    switch (filter) {
      case 'unread': return items.filter(n => n.unread);
      case 'important': return items.filter(n => n.important);
      case 'all':
      default: return items;
    }
  }, [items, filter]);

  function applyFilter(next) {
    setFilter(next);
    if (window.showToast) window.showToast('info', 'Filter Applied', `Showing ${next} notifications`);
  }

  function markAllAsRead() {
    setItems(prev => prev.map(n => ({ ...n, unread: false })));
    if (window.showToast) window.showToast('success', 'All Read', 'All notifications marked as read');
  }

  function dismiss(id) {
    // Optional: allow CSS slideOut animation by delaying removal
    setItems(prev => prev.filter(n => n.id !== id));
    if (window.showToast) window.showToast('info', 'Dismissed', 'Notification dismissed');
  }

  function handleAction(n, action) {
    if (action === 'dismiss') return dismiss(n.id);
    // Mark as read
    setItems(prev => prev.map(x => x.id === n.id ? { ...x, unread: false } : x));
    if (window.showToast) window.showToast('success', 'Action Completed', `${action} action completed for: ${n.title}`);
  }

  return (
    <div className="notification-center">
      <div className="notification-header">
        <h3 className="notification-title">Notifications</h3>
        <div className="notification-actions">
          <button className={`notification-filter ${filter === 'all' ? 'active' : ''}`} onClick={() => applyFilter('all')}>All</button>
          <button className={`notification-filter ${filter === 'unread' ? 'active' : ''}`} onClick={() => applyFilter('unread')}>Unread ({unreadCount})</button>
          <button className={`notification-filter ${filter === 'important' ? 'active' : ''}`} onClick={() => applyFilter('important')}>Important</button>
          <button className="mark-all-read" onClick={markAllAsRead}>Mark all as read</button>
        </div>
      </div>

      <div className="notification-list">
        {visibleItems.map((n) => (
          <div key={n.id} className={`notification-item ${n.unread ? 'unread' : 'read'} ${n.important ? 'important' : ''}`} data-category={n.category}>
            <div className={`notification-icon ${n.iconClass}`}>{n.icon}</div>
            <div className="notification-content">
              <div className="notification-text">
                <strong>{n.title}</strong>
                <p>{n.text}</p>
              </div>
              <div className="notification-time">{n.time}</div>
            </div>
            <div className="notification-actions">
              {n.actions.map(a => (
                <button key={a.key} className={`action-btn ${a.primary ? 'primary' : ''}`} onClick={() => handleAction(n, a.key)}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


