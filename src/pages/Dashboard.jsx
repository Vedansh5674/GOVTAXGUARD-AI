import { Building2, AlertTriangle, AlertCircle, CheckCircle2, TrendingUp, Activity } from 'lucide-react';
import { useRealTime } from '../components/RealTimeContext';
import ActivityFeed from '../components/ActivityFeed';

const Dashboard = () => {
  const { stats } = useRealTime();

  const statData = [
    { 
      title: 'Total Businesses', 
      value: stats.totalBusinesses.toString(), 
      icon: <Building2 size={24} />, 
      change: '+14',
      color: 'var(--primary-color)',
      bg: 'rgba(99, 102, 241, 0.1)'
    },
    { 
      title: 'High Risk', 
      value: stats.highRisk.toString(), 
      icon: <AlertTriangle size={24} />, 
      change: '-2',
      color: '#ef4444',
      bg: 'rgba(239, 68, 68, 0.1)'
    },
    { 
      title: 'Medium Risk', 
      value: stats.mediumRisk.toString(), 
      icon: <AlertCircle size={24} />, 
      change: '+5',
      color: '#f59e0b',
      bg: 'rgba(245, 158, 11, 0.1)'
    },
    { 
      title: 'Low Risk', 
      value: stats.lowRisk.toString(), 
      icon: <CheckCircle2 size={24} />, 
      change: '+11',
      color: '#10b981',
      bg: 'rgba(16, 185, 129, 0.1)'
    },
  ];

  return (
    <div className="dashboard-container" style={{ maxWidth: '100%', padding: 0 }}>
      {/* Stats Grid */}
      <div className="stats-grid" style={{ marginBottom: '2.5rem' }}>
        {statData.map((stat, i) => (
          <div key={i} className="stat-card" style={{ borderTop: `4px solid ${stat.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
                {stat.icon}
              </div>
              <span style={{ 
                fontSize: '0.8rem', 
                fontWeight: '600', 
                color: stat.change.startsWith('+') ? '#10b981' : (stat.change.startsWith('-') ? '#ef4444' : 'var(--text-muted)'),
                background: stat.change.startsWith('+') ? 'rgba(16, 185, 129, 0.1)' : (stat.change.startsWith('-') ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.05)'),
                padding: '0.2rem 0.5rem',
                borderRadius: '6px'
              }}>
                {stat.change}
              </span>
            </div>
            <div className="stat-value" style={{ fontSize: '2.2rem' }}>{stat.value}</div>
            <div className="stat-label">{stat.title}</div>
          </div>
        ))}
      </div>

      {/* Overview Card */}
      <div className="auth-container" style={{ 
        maxWidth: '100%', 
        padding: '2.5rem', 
        marginBottom: '2.5rem',
        background: 'linear-gradient(135deg, var(--card-bg), rgba(99, 102, 241, 0.05))'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ marginBottom: '0.5rem', color: 'var(--text-main)', fontSize: '1.6rem', fontWeight: '700' }}>
              Risk Assessment Overview
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              We've identified 3 new high-risk entities in the last 24 hours. Action is recommended.
            </p>
          </div>
          <div style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-color)', padding: '1rem', borderRadius: '15px' }}>
            <TrendingUp size={32} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button className="btn-primary" style={{ width: 'auto', padding: '0.75rem 1.5rem' }}>Start Full Scan</button>
          <button style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            border: '1px solid var(--border-color)', 
            color: 'var(--text-main)', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '12px',
            cursor: 'pointer'
          }}>
            Review Alerts
          </button>
        </div>
      </div>

      {/* Grid for Chart and Activity Feed */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '2fr 1fr', 
        gap: '1.5rem',
        marginTop: '1.5rem'
      }}>
        {/* Risk Distribution Bar Chart */}
        <div className="auth-container" style={{ 
          maxWidth: '100%', 
          padding: '2.5rem', 
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          height: 'fit-content'
        }}>
          <h2 style={{ marginBottom: '2rem', color: 'var(--text-main)', fontSize: '1.4rem', fontWeight: '700' }}>
            Risk Distribution
          </h2>
          
          <div style={{ 
            height: '300px', 
            display: 'flex', 
            alignItems: 'flex-end', 
            justifyContent: 'space-around', 
            padding: '0 2rem 2rem 2rem',
            borderLeft: '2px solid var(--border-color)',
            borderBottom: '2px solid var(--border-color)',
            position: 'relative'
          }}>
            {/* Chart Bars */}
            {[
              { label: 'High Risk', value: stats.highRisk, color: '#ef4444', height: `${(stats.highRisk / 264) * 200}%` },
              { label: 'Medium Risk', value: stats.mediumRisk, color: '#f59e0b', height: `${(stats.mediumRisk / 264) * 200}%` },
              { label: 'Low Risk', value: stats.lowRisk, color: '#10b981', height: `${(stats.lowRisk / 264) * 100}%` }
            ].map((bar, i) => (
              <div key={i} style={{ 
                width: '15%', 
                height: bar.height, 
                background: `linear-gradient(to top, ${bar.color}, ${bar.color}dd)`, 
                borderRadius: '8px 8px 0 0',
                position: 'relative',
                transition: 'all 0.5s ease-out',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{ 
                  position: 'absolute', 
                  top: '-30px', 
                  color: 'var(--text-main)', 
                  fontWeight: '700',
                  fontSize: '1rem'
                }}>
                  {bar.value}
                </div>
                <div style={{ 
                  position: 'absolute', 
                  bottom: '-40px', 
                  color: 'var(--text-muted)', 
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  whiteSpace: 'nowrap'
                }}>
                  {bar.label}
                </div>
                
                {/* Hover Effect Overlay */}
                <div className="bar-hover" style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'rgba(255, 255, 255, 0.1)',
                  opacity: 0,
                  transition: 'opacity 0.2s',
                  borderRadius: '8px 8px 0 0'
                }} 
                onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="auth-container" style={{ 
          maxWidth: '100%', 
          padding: '2rem', 
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          height: 'fit-content'
        }}>
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
