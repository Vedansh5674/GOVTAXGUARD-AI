import React from 'react';
import { useRealTime } from './RealTimeContext';

const ActivityFeed = () => {
  const { activities } = useRealTime();

  return (
    <div className="activity-feed">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)' }}>Live Activity</h3>
        <div className="live-indicator">
          <span className="live-dot"></span>
          LIVE
        </div>
      </div>
      <div className="activity-feed-container">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div style={{ 
              width: '36px', 
              height: '36px', 
              background: 'rgba(255,255,255,0.05)', 
              borderRadius: '10px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontSize: '1.1rem',
              flexShrink: 0
            }}>
              {activity.icon}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '0.2rem' }}>{activity.message}</p>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
