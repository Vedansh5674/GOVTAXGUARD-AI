import React from 'react';
import { useRealTime } from './RealTimeContext';
import { ShieldAlert, AlertTriangle, Info, CheckCircle2, X } from 'lucide-react';

const NotificationToast = () => {
  const { toasts } = useRealTime();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          <div className="toast-icon" style={{ 
            background: toast.severity === 'CRITICAL' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)',
            color: toast.severity === 'CRITICAL' ? '#ef4444' : 'var(--primary-color)'
          }}>
            {toast.severity === 'CRITICAL' ? <ShieldAlert size={20} /> : <Info size={20} />}
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', marginBottom: '0.25rem' }}>{toast.title}</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{toast.message}</p>
          </div>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', alignSelf: 'flex-start' }}>
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationToast;
