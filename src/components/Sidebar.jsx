import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  BarChart3, 
  Bell, 
  LogOut, 
  Sun, 
  Moon,
  X,
  Activity,
  PieChart
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar, theme, toggleTheme }) => {
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
    { name: 'Businesses', icon: <Building2 size={20} />, path: '/businesses' },
    { name: 'Graph', icon: <BarChart3 size={20} />, path: '/graph' },
    { name: 'Alerts', icon: <Bell size={20} />, path: '/alerts' },
    { name: 'Analyzer', icon: <Activity size={20} />, path: '/analyzer' },
    { name: 'Analytics', icon: <PieChart size={20} />, path: '/analytics' },
  ];

  const handleLogout = () => {
    // Clear auth state if needed
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div className="sidebar-logo">GOVTAXGUARD AI</div>
        <button 
          onClick={toggleSidebar} 
          className="mobile-only" 
          style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>
      </div>

      <nav className="nav-links">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => window.innerWidth <= 768 && toggleSidebar()}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="theme-toggle" onClick={toggleTheme}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>
              {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </span>
          </div>
          <div style={{ 
            width: '36px', 
            height: '20px', 
            background: theme === 'dark' ? 'var(--primary-color)' : '#cbd5e1', 
            borderRadius: '20px',
            position: 'relative',
            transition: 'all 0.3s ease'
          }}>
            <div style={{ 
              width: '14px', 
              height: '14px', 
              background: 'white', 
              borderRadius: '50%', 
              position: 'absolute',
              top: '3px',
              left: theme === 'dark' ? '19px' : '3px',
              transition: 'all 0.3s ease'
            }} />
          </div>
        </div>

        <button 
          onClick={handleLogout} 
          className="nav-link" 
          style={{ background: 'none', border: 'none', width: '100%', cursor: 'pointer', marginTop: '0.5rem' }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .mobile-only { display: block !important; }
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
