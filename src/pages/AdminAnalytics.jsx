import React, { useState, useEffect } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { ShieldAlert, Landmark, Building2, TrendingUp, DollarSign } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AdminAnalytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json');
        const json = await response.json();
        setData(json);
      } catch (err) {
        console.error('Failed to load data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '10rem', background: 'var(--bg-main)' }}>
        <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto mb-6"></div>
        <h2 className="text-xl font-bold animate-pulse uppercase tracking-widest">Aggregating Risk Analytics...</h2>
      </div>
    );
  }

  // 1. Calculate Total Fraud Amount (Total Gap)
  const totalFraud = data.reduce((sum, item) => sum + (item.gap || 0), 0);
  const formattedFraud = `₹${(totalFraud / 1000000).toFixed(2)}M`;

  // 2. Top Risky Banks (Group by bank, sum gap)
  const banksMap = {};
  data.forEach(item => {
    if (item.bank) {
      banksMap[item.bank] = (banksMap[item.bank] || 0) + (item.gap || 0);
    }
  });
  
  const banksData = Object.entries(banksMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // Top 5 banks

  // 3. Top 5 Suspicious Businesses (Sort by gap)
  const topBusinesses = [...data]
    .sort((a, b) => (b.gap || 0) - (a.gap || 0))
    .slice(0, 5);

  // Chart Colors (Tailwind mappings)
  const colors = {
    brand: '#6366f1',
    emerald: '#10b981',
    amber: '#f59e0b',
    red: '#ef4444',
    purple: '#8b5cf6',
    slate: '#334155',
    textMain: '#f8fafc',
    textMuted: '#94a3b8'
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    color: colors.textMuted,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: colors.textMuted, font: { family: 'Inter', size: 12 } }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: colors.textMain,
        bodyColor: colors.textMuted,
        padding: 12,
        cornerRadius: 8,
        displayColors: true
      }
    },
    scales: {
      x: { 
        ticks: { color: colors.textMuted, font: { family: 'Inter', size: 10 } },
        grid: { color: 'rgba(255,255,255,0.05)' } 
      },
      y: { 
        ticks: { color: colors.textMuted, font: { family: 'Inter', size: 10 } },
        grid: { color: 'rgba(255,255,255,0.05)' } 
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    color: colors.textMuted,
    plugins: {
      legend: {
        position: 'right',
        labels: { color: colors.textMuted, font: { family: 'Inter', size: 12 } }
      }
    }
  };

  const barChartData = {
    labels: topBusinesses.map(b => b.businessName),
    datasets: [
      {
        label: 'Fraud Deviation Gap (₹)',
        data: topBusinesses.map(b => b.gap),
        backgroundColor: colors.brand,
        borderColor: '#818cf8',
        borderWidth: 1,
        borderRadius: 6,
        hoverBackgroundColor: '#818cf8'
      }
    ]
  };

  const pieChartData = {
    labels: banksData.map(b => b[0]),
    datasets: [
      {
        label: 'Total Risk Exposure (₹)',
        data: banksData.map(b => b[1]),
        backgroundColor: [
          colors.red,
          colors.amber,
          colors.purple,
          colors.brand,
          colors.emerald
        ],
        borderWidth: 0,
        hoverOffset: 4
      }
    ]
  };

  return (
    <div className="analytics-container space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Admin Analytics</h2>
          <p className="text-slate-400 text-sm">System-wide operational risk intelligence and reporting.</p>
        </div>
        <div className="bg-indigo-600/20 border border-indigo-500/50 text-indigo-400 px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center gap-2">
          <Activity size={16} /> Real-time Audit
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Total Fraud Card */}
        <div className="bg-slate-900 border border-slate-700/50 p-6 rounded-3xl shadow-xl flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/30">
            <DollarSign size={28} className="text-red-500" />
          </div>
          <div>
            <div className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Total Detected Fraud</div>
            <div className="text-3xl font-black text-white">{formattedFraud}</div>
          </div>
        </div>

        {/* High Risk Businesses Count */}
        <div className="bg-slate-900 border border-slate-700/50 p-6 rounded-3xl shadow-xl flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center border border-amber-500/30">
            <Building2 size={28} className="text-amber-500" />
          </div>
          <div>
            <div className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Flagged Entities</div>
            <div className="text-3xl font-black text-white">{data.filter(d => d.riskScore > 50).length}</div>
          </div>
        </div>

        {/* Top Risky Bank */}
        <div className="bg-slate-900 border border-slate-700/50 p-6 rounded-3xl shadow-xl flex items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/30">
            <Landmark size={28} className="text-indigo-500" />
          </div>
          <div>
            <div className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Primary Risk Bank</div>
            <div className="text-2xl font-black text-white truncate max-w-[150px]">{banksData[0]?.[0] || 'N/A'}</div>
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Bar Chart - Top Suspects */}
        <div className="bg-slate-900 border border-slate-700/50 p-6 rounded-3xl shadow-xl flex flex-col h-[450px]">
          <div className="flex items-center gap-3 mb-6">
            <ShieldAlert size={20} className="text-red-500" />
            <h3 className="text-lg font-bold text-white">Top 5 Suspicious Businesses</h3>
          </div>
          <div className="flex-1 w-full relative">
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </div>

        {/* Pie Chart - Bank Exposure */}
        <div className="bg-slate-900 border border-slate-700/50 p-6 rounded-3xl shadow-xl flex flex-col h-[450px]">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp size={20} className="text-amber-500" />
            <h3 className="text-lg font-bold text-white">Bank Risk Exposure Distribution</h3>
          </div>
          <div className="flex-1 w-full relative pb-4">
            <Pie data={pieChartData} options={pieOptions} />
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminAnalytics;
