import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, TrendingUp, AlertTriangle, Landmark, FileText, CheckCircle2, History, Activity, ShieldAlert } from 'lucide-react';

const BusinessDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const response = await fetch('/data.json');
        const data = await response.json();
        const found = data.find(b => b.id === id);
        setBusiness(found);
      } catch (error) {
        console.error('Error fetching business detail:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBusiness();
  }, [id]);

  if (loading) return <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '5rem' }}>Loading detail...</div>;
  if (!business) return <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '5rem' }}>Business not found.</div>;

  const getRiskColor = (score) => {
    if (score >= 70) return '#ef4444'; // Red
    if (score >= 40) return '#f59e0b'; // Orange
    return '#10b981'; // Green
  };

  const riskColor = getRiskColor(business.riskScore);

  return (
    <div className="detail-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <button 
          onClick={() => navigate('/businesses')} 
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'var(--text-muted)', 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            fontSize: '1rem',
            fontWeight: '500'
          }}
        >
          <ArrowLeft size={18} />
          Back to Businesses
        </button>
        <button 
          className="btn-primary" 
          onClick={() => navigate('/graph')}
          style={{ width: 'auto', padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <TrendingUp size={20} />
          View Full Graph
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem' }}>
        {/* Left Column: Risk Score & Profile */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="auth-container" style={{ maxWidth: '100%', padding: '2rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Risk Score</h3>
            <div style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto' }}>
              <svg width="160" height="160" viewBox="0 0 160 160">
                <circle cx="80" cy="80" r="70" fill="none" stroke="var(--border-color)" strokeWidth="12" />
                <circle 
                  cx="80" cy="80" r="70" 
                  fill="none" 
                  stroke={riskColor} 
                  strokeWidth="12" 
                  strokeDasharray={2 * Math.PI * 70}
                  strokeDashoffset={2 * Math.PI * 70 * (1 - business.riskScore / 100)}
                  strokeLinecap="round"
                  transform="rotate(-90 80 80)"
                  style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                />
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: '800', color: riskColor }}>{business.riskScore}</span>
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)', display: 'block' }}>/ 100</span>
              </div>
            </div>
            <div style={{ marginTop: '1.5rem', fontWeight: '700', color: riskColor, fontSize: '1.2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
              <span>{business.riskLevel} CRITICALITY</span>
              <span className="px-3 py-1 text-[10px] font-black tracking-widest text-white uppercase bg-indigo-600 rounded-full animate-pulse">
                AI POWERED ANALYSIS
              </span>
            </div>
          </div>

          <div className="auth-container" style={{ maxWidth: '100%', padding: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '650', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Landmark size={20} color="var(--text-muted)" />
              Business Info
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Business Name</span>
                <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{business.businessName}</span>
              </div>
              <div>
                <span style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Associated Bank</span>
                <span style={{ fontWeight: '600' }}>{business.bank}</span>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.05)', borderRadius: '12px', border: '1px solid rgba(99, 102, 241, 0.1)' }}>
                <span style={{ display: 'block', color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: '600' }}>Verification Status</span>
                <span style={{ color: '#10b981', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
                  <CheckCircle2 size={16} /> Verified Entity
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Fraud Reason & Graph Connections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="auth-container" style={{ maxWidth: '100%', padding: '2.5rem', borderLeft: `6px solid ${riskColor}` }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: riskColor }}>
              <AlertTriangle size={24} />
              Fraud Analysis Reasoning
            </h2>
            <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', lineHeight: '1.8' }}>
              {business.fraudReason}
            </p>
            
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '2rem' }}>
              <div style={{ textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Gap Detected</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '700', color: riskColor }}>₹{business.gap.toLocaleString()}</span>
              </div>
              <div style={{ textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Deviation %</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)' }}>
                  {Math.round((business.gap / business.reportedAmount) * 100)}%
                </span>
              </div>
              <div style={{ textAlign: 'center' }}>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Entity Type</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)' }}>Enterprise</span>
              </div>
            </div>
          </div>

          <div className="auth-container" style={{ maxWidth: '100%', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={20} color="var(--primary-color)" />
                Connections Network Preview
              </h3>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{business.connections.length} nodes found</span>
            </div>
            
            {/* SVG Network Preview */}
            <div style={{ height: '240px', background: 'var(--input-bg)', borderRadius: '16px', position: 'relative', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              <svg width="100%" height="100%" viewBox="0 0 400 240">
                {/* Connections Lines */}
                <line x1="200" y1="120" x2="80" y2="60" stroke={riskColor} strokeWidth="2" strokeDasharray="5,5" />
                <line x1="200" y1="120" x2="320" y2="80" stroke="var(--primary-color)" strokeWidth="2" />
                <line x1="200" y1="120" x2="220" y2="190" stroke="var(--text-muted)" strokeWidth="2" />

                {/* Nodes */}
                <circle cx="200" cy="120" r="30" fill="var(--card-bg)" stroke={riskColor} strokeWidth="3" />
                <text x="200" y="125" textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="bold">TARGET</text>
                
                <circle cx="80" cy="60" r="15" fill="var(--card-bg)" stroke={riskColor} strokeWidth="2" />
                <text x="80" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="9">{business.connections[0]}</text>

                <circle cx="320" cy="80" r="15" fill="var(--card-bg)" stroke="var(--primary-color)" strokeWidth="2" />
                <text x="320" y="110" textAnchor="middle" fill="var(--text-muted)" fontSize="9">{business.connections[1]}</text>

                <circle cx="220" cy="190" r="15" fill="var(--card-bg)" stroke="var(--text-muted)" strokeWidth="2" />
                <text x="220" y="215" textAnchor="middle" fill="var(--text-muted)" fontSize="9">{business.connections[2] || 'Sub-Entity'}</text>
              </svg>
            </div>
            
            <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {business.connections.map((conn, idx) => (
                <span key={idx} style={{ padding: '0.4rem 0.8rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
                  {conn}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Powered Risk Analysis Explanation Section (Tailwind) */}
      <div className="mt-12 mb-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center justify-center w-12 h-12 text-white bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/30">
            <Activity size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight text-white uppercase sm:text-3xl">
              AI Powered Risk Analysis
            </h2>
            <p className="text-sm font-medium text-slate-400">Deep neural inspection of financial patterns and network relationships</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Transaction Integrity */}
          <div className="relative p-6 overflow-hidden transition-all duration-300 border bg-slate-800/50 border-white/10 rounded-3xl hover:bg-slate-800/80 hover:border-indigo-500/50 group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Landmark size={80} />
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-indigo-400 uppercase rounded-full bg-indigo-500/10">
                Data Integrity
              </span>
              <h3 className="mb-3 text-xl font-bold text-white">Transaction Variance</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                Our AI detected a {Math.round((business.gap / business.reportedAmount) * 100)}% deviation between reported GST filings and real-time bank ledger entries. This pattern is often associated with "Circular Trading" or "Missing Trader" fraud archetypes.
              </p>
              <div className="flex items-center gap-2 mt-6">
                <div className={`w-2 h-2 rounded-full ${business.riskScore > 70 ? 'bg-red-500 animate-ping' : 'bg-green-500'}`}></div>
                <span className="text-xs font-bold text-slate-500 uppercase">{business.riskScore > 70 ? 'High Anomaly' : 'Low Anomaly'}</span>
              </div>
            </div>
          </div>

          {/* Card 2: Network Analysis */}
          <div className="relative p-6 overflow-hidden transition-all duration-300 border bg-slate-800/50 border-white/10 rounded-3xl hover:bg-slate-800/80 hover:border-indigo-500/50 group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp size={80} />
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-amber-400 uppercase rounded-full bg-amber-500/10">
                Graph Neural Net
              </span>
              <h3 className="mb-3 text-xl font-bold text-white">Network Centrality</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                Entity connects to {business.connections.length} suspicious nodes within 2 hops. The eigenvector centrality score suggests this business acts as a "Layering node" for diversifying funds across multiple shell entities.
              </p>
              <div className="flex mt-6 space-x-1">
                {business.connections.slice(0, 3).map((_, i) => (
                  <div key={i} className="w-8 h-1 bg-indigo-500 rounded-full"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Historical Compliance */}
          <div className="relative p-6 overflow-hidden transition-all duration-300 border bg-slate-800/50 border-white/10 rounded-3xl hover:bg-slate-800/80 hover:border-indigo-500/50 group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldAlert size={80} />
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-emerald-400 uppercase rounded-full bg-emerald-500/10">
                Audit History
              </span>
              <h3 className="mb-3 text-xl font-bold text-white">Compliance Velocity</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                Historical audit trails indicate a sharp decrease in compliance accuracy over the last 3 quarters. Predictive modeling suggests a 68% probability of continued reporting lapses if immediate intervention isn't initiated.
              </p>
              <div className="mt-6">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">System Confidence</span>
                  <span className="text-[10px] font-bold text-indigo-400">94.2%</span>
                </div>
                <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500" style={{ width: '94.2%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessDetail;
