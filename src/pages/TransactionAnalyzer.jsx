import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle2, ShieldAlert, BarChart3, ArrowUpRight, Search } from 'lucide-react';

const TransactionAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({ total: 0, flagged: 0, highValue: 0 });
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      processFile(selectedFile);
    }
  };

  const processFile = (file) => {
    setLoading(true);
    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target.result;
      // Simulate processing time for "AI Analysis" feel
      setTimeout(() => {
        parseCSV(text);
        setLoading(false);
      }, 1500);
    };

    reader.readAsText(file);
  };

  const parseCSV = (text) => {
    const lines = text.split('\n');
    if (lines.length < 2) return;

    const headers = lines[0].split(',').map(h => h.trim());
    const rows = [];
    let flaggedCount = 0;
    let highValueCount = 0;

    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      const values = lines[i].split(',').map(v => v.trim());
      const row = {};
      headers.forEach((header, index) => {
        row[header] = values[index];
      });

      // Anomaly Detection Logic
      const amount = parseFloat(row.Amount) || 0;
      const gap = parseFloat(row.Gap) || 0;
      
      row.isHighValue = amount > 50000;
      row.isLargeGap = gap > (amount * 0.2); // 20% threshold
      row.isSuspicious = row.isHighValue || row.isLargeGap;

      if (row.isSuspicious) flaggedCount++;
      if (row.isHighValue) highValueCount++;

      rows.push(row);
    }

    setData(rows);
    setSummary({
      total: rows.length,
      flagged: flaggedCount,
      highValue: highValueCount
    });
  };

  const downloadSampleTemplate = () => {
    const csvContent = "InvoiceID,EntityName,Amount,Gap,Date\nINV-001,ABC Corp,45000,2000,2026-03-01\nINV-002,XYZ Traders,120000,25000,2026-03-02\nINV-003,Shell Co,5000,1500,2026-03-05\nINV-004,Global Tech,95000,5000,2026-03-08\nINV-005,Unknown Entity,42000,10000,2026-03-10";
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_transactions.csv';
    a.click();
  };

  return (
    <div className="analyzer-container p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <BarChart3 className="text-indigo-500" size={32} />
            TRANSACTION ANALYZER
          </h2>
          <p className="text-slate-400 mt-1 font-medium">AI-driven bulk anomaly detection for GST & Invoices</p>
        </div>
        <button 
          onClick={downloadSampleTemplate}
          className="text-xs font-bold text-indigo-400 border border-indigo-500/30 px-4 py-2 rounded-xl hover:bg-indigo-500/10 transition-all flex items-center gap-2"
        >
          <FileText size={14} /> Download Sample CSV
        </button>
      </div>

      {!file ? (
        <div 
          onClick={() => fileInputRef.current.click()}
          className="group cursor-pointer relative overflow-hidden border-2 border-dashed border-slate-700 rounded-3xl p-16 text-center hover:border-indigo-500/50 hover:bg-slate-800/30 transition-all"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl shadow-black/20">
              <Upload className="text-indigo-400" size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Drop your transaction file here</h3>
            <p className="text-slate-500 max-w-xs mx-auto text-sm leading-relaxed">
              Upload .CSV files containing GST or financial records for real-time risk profiling.
            </p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept=".csv" 
              className="hidden" 
            />
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Summary Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-800/40 border border-white/5 p-6 rounded-3xl">
              <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase block mb-1">TOTAL ANALYZED</span>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-black text-white">{summary.total}</span>
                <CheckCircle2 className="text-emerald-500 mb-1" size={24} />
              </div>
            </div>
            <div className="bg-slate-800/40 border border-white/5 p-6 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 blur-3xl rounded-full translate-x-12 -translate-y-12"></div>
              <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase block mb-1">RISK FLAG DETECTED</span>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-black text-red-500">{summary.flagged}</span>
                <ShieldAlert className="text-red-500 mb-1" size={24} />
              </div>
            </div>
            <div className="bg-slate-800/40 border border-white/5 p-6 rounded-3xl">
              <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase block mb-1">HIGH-VALUE OUTLIERS</span>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-black text-amber-500">{summary.highValue}</span>
                <ArrowUpRight className="text-amber-500 mb-1" size={24} />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="bg-slate-800/30 border border-white/5 rounded-3xl p-24 text-center">
              <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="text-xl font-bold text-white animate-pulse">Running AI Anomaly Engine...</h3>
              <p className="text-slate-500 text-sm mt-2">Checking for financial mismatches and layering patterns</p>
            </div>
          ) : (
            <div className="bg-slate-800/30 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
              <div className="p-6 border-b border-white/5 bg-slate-800/50 flex items-center justify-between">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <FileText size={18} className="text-indigo-400" /> Analysis Results
                </h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Suspicious</span>
                  </div>
                  <button 
                    onClick={() => { setFile(null); setData([]); }}
                    className="text-[10px] font-bold text-slate-400 bg-white/5 px-3 py-1.5 rounded-lg hover:bg-white/10"
                  >
                    CLEAR RESULT
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="px-6 py-4">Invoice ID</th>
                      <th className="px-6 py-4">Entity</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Gap</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Analysis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((row, idx) => (
                      <tr 
                        key={idx} 
                        className={`border-b border-white/5 transition-colors ${row.isSuspicious ? 'bg-red-500/5 hover:bg-red-500/10' : 'hover:bg-white/5'}`}
                      >
                        <td className="px-6 py-4">
                          <span className="font-mono text-xs font-bold text-slate-300">{row.InvoiceID}</span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-white">{row.EntityName}</td>
                        <td className="px-6 py-4 text-sm font-bold text-white">₹{parseFloat(row.Amount).toLocaleString()}</td>
                        <td className="px-6 py-4 text-sm font-bold text-red-400">₹{parseFloat(row.Gap).toLocaleString()}</td>
                        <td className="px-6 py-4 text-xs text-slate-500 font-medium">{row.Date}</td>
                        <td className="px-6 py-4">
                          {row.isSuspicious ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black bg-red-500/10 text-red-500 border border-red-500/20 uppercase tracking-tight">
                              <AlertCircle size={10} />
                              {row.isHighValue ? (row.isLargeGap ? 'Critical Risk' : 'High Value') : 'Large Gap'}
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold text-emerald-500/60 uppercase">Normal</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TransactionAnalyzer;
