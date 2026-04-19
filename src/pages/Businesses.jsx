import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Building, ArrowRight, AlertTriangle, Landmark, Activity } from 'lucide-react';

const Businesses = () => {
  const navigate = useNavigate();
  const [businesses, setBusinesses] = useState([]);
  const [filteredBusinesses, setFilteredBusinesses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json');
        const data = await response.json();
        setBusinesses(data);
        setFilteredBusinesses(data);
      } catch (error) {
        console.error('Error fetching business data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let result = businesses;

    if (searchTerm) {
      result = result.filter(b => 
        b.businessName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (riskFilter !== 'ALL') {
      result = result.filter(b => b.riskLevel === riskFilter);
    }

    setFilteredBusinesses(result);
  }, [searchTerm, riskFilter, businesses]);

  const getRiskColor = (score) => {
    if (score >= 70) return '#ef4444'; // Red
    if (score >= 40) return '#f59e0b'; // Orange
    return '#10b981'; // Green
  };

  if (loading) return <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '5rem' }}>Loading data...</div>;

  return (
    <>
      {/* AI Branding Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', padding: '0 0.5rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)' }}>Business Risk Shield</h2>
        <span className="flex items-center gap-1.5 px-4 py-1.5 text-[10px] font-black tracking-widest text-white bg-indigo-600 rounded-full animate-pulse shadow-lg shadow-indigo-500/20">
          <Activity size={14} />
          AI POWERED RISK ANALYSIS
        </span>
      </div>

      <div className="businesses-container">
        {/* Header & Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1', minWidth: '300px' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search by business name..." 
              className="form-control" 
              style={{ paddingLeft: '2.75rem', borderRadius: '12px' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--card-bg)', padding: '0.5rem 1rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <Filter size={18} color="var(--text-muted)" />
              <select 
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'var(--text-main)', fontWeight: '600', cursor: 'pointer', outline: 'none' }}
              >
                <option value="ALL">All Risks</option>
                <option value="HIGH">High Risk</option>
                <option value="MEDIUM">Medium Risk</option>
                <option value="LOW">Low Risk</option>
              </select>
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Showing <strong>{filteredBusinesses.length}</strong> results
            </div>
          </div>
        </div>

        {/* Results Table */}
        <div className="auth-container" style={{ maxWidth: '100%', padding: '0', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(99, 102, 241, 0.05)', color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ textAlign: 'left', padding: '1.25rem 1.5rem' }}>Business Name</th>
                  <th style={{ textAlign: 'left', padding: '1.25rem 1.5rem' }}>Reported / Expected</th>
                  <th style={{ textAlign: 'left', padding: '1.25rem 1.5rem' }}>Bank</th>
                  <th style={{ textAlign: 'left', padding: '1.25rem 1.5rem' }}>Gap / Deviation</th>
                  <th style={{ textAlign: 'left', padding: '1.25rem 1.5rem' }}>Risk Level</th>
                  <th style={{ textAlign: 'left', padding: '1.25rem 1.5rem' }}>Risk Score (%)</th>
                  <th style={{ textAlign: 'left', padding: '1.25rem 1.5rem', minWidth: '200px' }}>Reason</th>
                  <th style={{ textAlign: 'center', padding: '1.25rem 1.5rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBusinesses.length > 0 ? (
                  filteredBusinesses.map((b) => {
                    const riskColor = getRiskColor(b.riskScore);
                    return (
                      <tr 
                        key={b.id} 
                        onClick={() => navigate(`/businesses/${b.id}`)}
                        style={{ 
                          borderBottom: '1px solid var(--border-color)', 
                          color: 'var(--text-main)', 
                          cursor: 'pointer',
                          transition: 'background 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.03)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                              <Building size={18} />
                            </div>
                            <span style={{ fontWeight: '600' }}>{b.businessName}</span>
                          </div>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                            <span style={{ fontWeight: '600' }}>₹{b.reportedAmount.toLocaleString()}</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>₹{b.expectedAmount.toLocaleString()}</span>
                          </div>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            <Landmark size={14} />
                            {b.bank}
                          </div>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                            <span style={{ fontWeight: '700', color: riskColor }}>₹{b.gap.toLocaleString()}</span>
                            <div style={{ width: '60px', height: '4px', background: 'var(--border-color)', borderRadius: '2px', overflow: 'hidden' }}>
                              <div style={{ width: `${Math.min((b.gap / b.reportedAmount) * 100, 100)}%`, height: '100%', background: riskColor }} />
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <span style={{ 
                            padding: '0.35rem 0.75rem', 
                            borderRadius: '50px', 
                            fontSize: '0.75rem', 
                            fontWeight: '700',
                            background: `${riskColor}15`,
                            color: riskColor,
                            border: `1px solid ${riskColor}30`,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}>
                            <AlertTriangle size={12} />
                            {b.riskLevel}
                          </span>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontWeight: '800', fontSize: '1.1rem', color: riskColor }}>{b.riskScore}%</span>
                            <span style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-color)', fontWeight: '600' }}>AI</span>
                          </div>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem' }}>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.4', margin: 0 }}>
                            {b.fraudReason?.substring(0, 60)}...
                          </p>
                        </td>
                        <td style={{ padding: '1.25rem 1.5rem', textAlign: 'center' }}>
                          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                            <ArrowRight size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="8" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No businesses found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Businesses;
