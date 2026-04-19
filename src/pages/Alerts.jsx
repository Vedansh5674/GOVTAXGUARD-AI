import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, AlertCircle, Info, CheckCircle2, Bell, ShieldAlert, Eye, X, Filter } from 'lucide-react';
import { useRealTime } from '../components/RealTimeContext';

const Alerts = () => {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await fetch('/alerts.json');
        const data = await response.json();
        setAlerts(data);
      } catch (error) {
        console.error('Error fetching alerts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'CRITICAL': return { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', pulse: true };
      case 'HIGH': return { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)', pulse: false };
      case 'MEDIUM': return { color: '#eab308', bg: 'rgba(234, 179, 8, 0.1)', pulse: false };
      case 'LOW': return { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)', pulse: false };
      default: return { color: 'var(--text-muted)', bg: 'rgba(255, 255, 255, 0.05)', pulse: false };
    }
  };

  const getAlertIcon = (severity) => {
    switch (severity) {
      case 'CRITICAL': return <ShieldAlert size={20} />;
      case 'HIGH': return <AlertTriangle size={20} />;
      case 'MEDIUM': return <AlertCircle size={20} />;
      default: return <Info size={20} />;
    }
  };

  const { recentAlerts } = useRealTime();

  const allAlerts = [...recentAlerts, ...alerts];

  const filteredAlerts = allAlerts.filter(alert => {
    if (filter === 'ALL') return true;
    if (filter === 'CRITICAL') return alert.severity === 'CRITICAL';
    if (filter === 'HIGH') return alert.severity === 'HIGH' || alert.severity === 'CRITICAL';
    return true;
  });

  const dismissAlert = (id) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  if (loading) return <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '5rem' }}>Analyzing recent activities...</div>;

  return (
    <div className="alerts-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '700', color: 'var(--text-main)' }}>AI Fraud Monitoring</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.4rem' }}>Real-time pattern recognition and anomaly detection</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ 
            display: 'flex', 
            background: 'var(--input-bg)', 
            padding: '0.3rem', 
            borderRadius: '12px', 
            border: '1px solid var(--border-color)' 
          }}>
            {['ALL', 'CRITICAL', 'HIGH'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                style={{ 
                  padding: '0.5rem 1rem', 
                  borderRadius: '10px', 
                  border: 'none', 
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  background: filter === f ? 'var(--primary-color)' : 'transparent',
                  color: filter === f ? '#fff' : 'var(--text-muted)',
                  transition: 'all 0.2s ease'
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <button 
            className="btn-primary" 
            onClick={() => setAlerts([])}
            style={{ width: 'auto', padding: '0.6rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 0 }}
          >
            <CheckCircle2 size={18} />
            Resolve All
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {filteredAlerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)', border: '2px dashed var(--border-color)', borderRadius: '24px' }}>
            <ShieldAlert size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
            <h3>No Active Threats Detected</h3>
            <p>Your systems are currently secure and monitoring in real-time.</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const styles = getSeverityStyle(alert.severity);
            return (
              <div 
                key={alert.id} 
                className={`auth-container ${styles.pulse ? 'pulse-alert' : ''}`}
                style={{ 
                  maxWidth: '100%', 
                  padding: '1.75rem 2.25rem', 
                  background: 'var(--card-bg)', 
                  display: 'flex', 
                  gap: '2rem', 
                  alignItems: 'flex-start',
                  borderLeft: `6px solid ${styles.color}`,
                  position: 'relative'
                }}
              >
                <div style={{ 
                  width: '50px', 
                  height: '50px', 
                  borderRadius: '14px', 
                  background: styles.bg, 
                  color: styles.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {getAlertIcon(alert.severity)}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: '800', color: styles.color, letterSpacing: '0.05em' }}>{alert.severity} • {alert.type}</span>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginTop: '0.25rem' }}>{alert.businessName}</h3>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Bell size={14} /> {alert.time}
                    </span>
                  </div>
                  
                  <p style={{ color: 'var(--text-main)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {alert.reason}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      Impacted Amount: <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{alert.amount}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button 
                        onClick={() => dismissAlert(alert.id)}
                        style={{ padding: '0.6rem 1rem', background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '10px', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                      >
                        <X size={16} /> Hide
                      </button>
                      <button 
                        onClick={() => navigate(`/businesses/${alert.businessId}`)}
                        style={{ padding: '0.6rem 1.25rem', background: 'var(--primary-color)', border: 'none', borderRadius: '10px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600' }}
                      >
                        <Eye size={16} /> Investigate
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Alerts;
