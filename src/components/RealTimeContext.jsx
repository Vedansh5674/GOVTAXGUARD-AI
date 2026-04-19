import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const RealTimeContext = createContext();

export const useRealTime = () => useContext(RealTimeContext);

export const RealTimeProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const [activities, setActivities] = useState([
    { id: 1, type: 'SCAN', message: 'System scan initiated for Maharashtra region', time: 'Just now', icon: '🔍' },
    { id: 2, type: 'ALERT', message: 'High-value transaction flagged: GSTIN-27AA...', time: '1m ago', icon: '⚠️' },
    { id: 3, type: 'SUCCESS', message: 'Database sync completed successfully', time: '3m ago', icon: '✅' },
  ]);
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [stats, setStats] = useState({
    totalBusinesses: 264,
    highRisk: 12,
    mediumRisk: 48,
    lowRisk: 204
  });

  const addToast = useCallback((toast) => {
    const id = Date.now();
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

  const addActivity = useCallback((activity) => {
    setActivities(prev => [{ ...activity, id: Date.now() }, ...prev].slice(0, 50));
  }, []);

  // Simulate Real-time Data
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update stats
      const rand = Math.random();
      if (rand > 0.7) {
        setStats(prev => ({
          ...prev,
          totalBusinesses: prev.totalBusinesses + (Math.random() > 0.5 ? 1 : 0),
          highRisk: prev.highRisk + (Math.random() > 0.9 ? 1 : 0),
        }));

        // Randomly add activity
        const mockActivities = [
          { type: 'SCAN', message: `Scanning GSTIN-${Math.floor(Math.random() * 1000)}...`, icon: '🔍' },
          { type: 'ALERT', message: `Pattern mismatch detected in Sector ${Math.floor(Math.random() * 20)}`, icon: '⚠️' },
          { type: 'INFO', message: 'Updating risk assessment profiles', icon: 'ℹ️' },
          { type: 'SUCCESS', message: 'Audit report generated for Textile Sector', icon: '📄' }
        ];
        const newAct = mockActivities[Math.floor(Math.random() * mockActivities.length)];
        addActivity({ ...newAct, time: 'Just now' });

        // Occasionally show a toast
        if (Math.random() > 0.85) {
          addToast({
            title: 'Critical Anomaly Detected',
            message: `Unusual ITC claim pattern found in GSTIN-09AB...`,
            severity: 'CRITICAL'
          });
          setRecentAlerts(prev => [{
            id: Date.now(),
            businessName: `Unknown Corp ${Math.floor(Math.random() * 100)}`,
            severity: 'CRITICAL',
            type: 'Anomaly',
            reason: 'Unusual ITC claim pattern found during automated scan.',
            time: 'Just now',
            amount: '₹' + (Math.random() * 50).toFixed(2) + 'L'
          }, ...prev]);
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [addActivity, addToast]);

  return (
    <RealTimeContext.Provider value={{ toasts, activities, stats, recentAlerts, addToast, addActivity }}>
      {children}
    </RealTimeContext.Provider>
  );
};
