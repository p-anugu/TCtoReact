/**
 * Toast system – React port of original toasts.
 * - Use window.showToast(type, title, message, duration) provided by ToastContainer.
 * - <ToastContainer position="top-right|top-left|top-center|bottom-right|bottom-left|bottom-center" />
 * Uses design tokens for colors/spacing and slide-in animation.
 */
import React, { useState, useEffect } from "react";
import "../styles/design-tokens.css";
import "../styles/base.css";

// Toast component derived from original JavaScript functionality
export default function Toast({ type = "info", title, message, duration = 5000, onClose }) {
  // Start hidden so we can add the "show" class on the next tick to trigger the slide-in animation
  const [isVisible, setIsVisible] = useState(false);

  // Enter animation trigger
  useEffect(() => {
    const enterTimer = setTimeout(() => {
      setIsVisible(true);
    }, 10);
    return () => clearTimeout(enterTimer);
  }, []);

  // Auto-dismiss
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        onClose?.();
      }, 300); // Allow time for fade out animation
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const iconMap = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️"
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  return (
    <div className={`toast ${type} ${isVisible ? "show" : ""}`}>
      <div className={`toast-icon ${type}`}>{iconMap[type]}</div>
      <div className="toast-content">
        <div className="toast-title">{title}</div>
        <div className="toast-message">{message}</div>
      </div>
      <button className="toast-close" onClick={handleClose}>
        ×
      </button>
    </div>
  );
}

// Toast Container component
export function ToastContainer({ position = 'top-right' } = {}) {
  const [toasts, setToasts] = useState([]);

  const showToast = (type, title, message, duration = 5000) => {
    const id = Date.now() + Math.random();
    const newToast = { id, type, title, message, duration };
    
    setToasts(prev => [...prev, newToast]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const positionStyle = React.useMemo(() => {
    const style = { top: 'auto', bottom: 'auto', left: 'auto', right: 'auto' };
    switch (position) {
      case 'top-left':
        style.top = 20; style.left = 20; break;
      case 'top-right':
        style.top = 20; style.right = 20; break;
      case 'bottom-left':
        style.bottom = 20; style.left = 20; break;
      case 'bottom-right':
        style.bottom = 20; style.right = 20; break;
      case 'top-center':
        style.top = 20; style.left = '50%'; style.transform = 'translateX(-50%)'; break;
      case 'bottom-center':
        style.bottom = 20; style.left = '50%'; style.transform = 'translateX(-50%)'; break;
      default:
        style.top = 20; style.right = 20;
    }
    return style;
  }, [position]);

  // Make showToast globally available
  useEffect(() => {
    window.showToast = showToast;
    return () => {
      delete window.showToast;
    };
  }, []);

  return (
    <div className="toast-container" id="toast-container" style={positionStyle}>
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          type={toast.type}
          title={toast.title}
          message={toast.message}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
      
      <style>{`
        .toast-container {
          position: fixed;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .toast {
          display: flex;
          align-items: flex-start;
          background: var(--neutral-white);
          border-radius: var(--radius-lg);
          padding: var(--space-4);
          box-shadow: var(--shadow-lg);
          min-width: 300px;
          max-width: 400px;
          transform: translateX(100%);
          opacity: 0;
          transition: all 0.3s ease;
        }

        .toast.show { transform: translateX(0); opacity: 1; }

        .toast.success { border-left: 4px solid var(--success); }
        .toast.error { border-left: 4px solid var(--error); }
        .toast.warning { border-left: 4px solid var(--warning); }
        .toast.info { border-left: 4px solid var(--info); }

        .toast-icon { margin-right: var(--space-3); font-size: 20px; }
        .toast-content { flex: 1; }
        .toast-title { font-weight: var(--font-bold); color: var(--neutral-grey-dark); margin-bottom: var(--space-1); }
        .toast-message { color: var(--neutral-grey-medium); font-size: var(--text-sm); }

        .toast-close {
          background: none;
          border: none;
          font-size: 18px;
          cursor: pointer;
          color: var(--neutral-grey-medium);
          margin-left: var(--space-2);
          padding: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .toast-close:hover { color: var(--neutral-grey-dark); }
      `}</style>
    </div>
  );
}
