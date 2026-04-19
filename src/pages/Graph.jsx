import React, { useState, useEffect, useMemo, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { Maximize2, ZoomIn, ZoomOut, RefreshCcw, ShieldAlert, AlertTriangle, Building2, TrendingUp, Info, ArrowRight, Activity, Percent } from 'lucide-react';

const Graph = () => {
  const fgRef = useRef();
  const [data, setData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const [hoverNode, setHoverNode] = useState(null);
  
  // Fraud Pattern States
  const [detectedCycles, setDetectedCycles] = useState([]);
  const [highValueLinks, setHighValueLinks] = useState([]);
  const [selectedPattern, setSelectedPattern] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [graphRes, businessRes] = await Promise.all([
          fetch('/graph.json'),
          fetch('/data.json')
        ]);
        
        const graphData = await graphRes.json();
        const businessData = await businessRes.json();

        // Enrich nodes with Risk Scores from data.json
        const enrichedNodes = graphData.nodes.map(node => {
          const business = businessData.find(b => b.id === node.id);
          return {
            ...node,
            riskScore: business ? business.riskScore : (node.id > 8 ? 90 : 20), // Default high for shells
            riskLevel: business ? business.riskLevel : (node.id > 8 ? 'CRITICAL' : 'LOW')
          };
        });

        const finalData = { ...graphData, nodes: enrichedNodes };
        setData(finalData);
        
        // Run AI Analysis Algorithms
        const cycles = findCycles(finalData);
        setDetectedCycles(cycles);
        
        const hv = findHighValueAnomalies(finalData);
        setHighValueLinks(hv);
        
        if (cycles.length > 0) setSelectedPattern({ type: 'cycle', data: cycles[0] });
      } catch (err) {
        console.error('Error loading graph data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Algorithm: DFS Cycle Detection (Detects A -> B -> C -> A)
  const findCycles = (graph) => {
    const adj = {};
    graph.nodes.forEach(n => adj[n.id] = []);
    graph.links.forEach(l => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (adj[s]) adj[s].push(t);
    });

    const cycles = [];
    const visited = new Set();
    const recStack = new Set();

    const dfs = (v, path) => {
      visited.add(v);
      recStack.add(v);
      path.push(v);

      if (adj[v]) {
        for (const neighbor of adj[v]) {
          if (!visited.has(neighbor)) {
            if (dfs(neighbor, [...path])) return true;
          } else if (recStack.has(neighbor)) {
            const cyclePath = path.slice(path.indexOf(neighbor));
            cycles.push(cyclePath);
            return true;
          }
        }
      }

      recStack.delete(v);
      return false;
    };

    for (const node of graph.nodes) {
      if (!visited.has(node.id)) {
        if (dfs(node.id, [])) break;
      }
    }
    return cycles;
  };

  const findHighValueAnomalies = (graph) => {
    const pairCounts = {};
    const highValueLinks = [];
    graph.links.forEach(l => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      const pairKey = [s, t].sort().join('-');
      if (l.value >= 1000000) {
        pairCounts[pairKey] = (pairCounts[pairKey] || 0) + 1;
        if (pairCounts[pairKey] > 1) highValueLinks.push(l);
      }
    });
    return highValueLinks;
  };

  const isNodeInCycle = (nodeId) => detectedCycles.some(cycle => cycle.includes(String(nodeId)));

  const isLinkInPattern = (link) => {
    const s = String(typeof link.source === 'object' ? link.source.id : link.source);
    const t = String(typeof link.target === 'object' ? link.target.id : link.target);
    const inCycle = detectedCycles.some(cycle => {
      const sIdx = cycle.indexOf(s);
      const tIdx = cycle.indexOf(t);
      if (sIdx === -1 || tIdx === -1) return false;
      return (sIdx + 1) % cycle.length === tIdx;
    });
    if (inCycle) return 'cycle';
    if (link.value >= 1000000) return 'high_value';
    return null;
  };

  const getHeatmapColor = (score) => {
    if (score >= 70) return '#ef4444'; // Red
    if (score >= 40) return '#f59e0b'; // Amber
    return '#10b981'; // Green
  };

  const getEdgeThickness = (value) => {
    if (value >= 2000000) return 6;
    if (value >= 1000000) return 4;
    if (value >= 500000) return 2.5;
    return 1.2;
  };

  if (loading) return (
    <div style={{ color: 'var(--text-main)', textAlign: 'center', padding: '10rem', background: 'var(--bg-main)' }}>
      <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto mb-6"></div>
      <h2 className="text-xl font-bold animate-pulse uppercase tracking-widest">Compiling Heatmap Data...</h2>
    </div>
  );

  return (
    <div className="graph-container" style={{ position: 'relative', height: 'calc(100vh - 120px)', borderRadius: '24px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#0a0a0c' }}>
      
      {/* Legend Overlay - Top Right */}
      <div className="absolute top-6 right-6 z-50 animate-in fade-in slide-in-from-right-4 duration-500">
        <div className="bg-slate-900/80 border border-white/10 backdrop-blur-md p-5 rounded-3xl w-56 shadow-2xl">
          <h4 className="text-white text-xs font-black tracking-widest uppercase mb-4 flex items-center gap-2">
            <Info size={14} className="text-indigo-400" /> Heatmap Legend
          </h4>
          
          <div className="space-y-4">
            <div>
              <span className="text-[9px] font-bold text-slate-500 uppercase block mb-2">Entity Risk level</span>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm shadow-red-500/50"></div>
                  <span className="text-[11px] text-slate-300 font-medium">Critical (&gt;70%)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50"></div>
                  <span className="text-[11px] text-slate-300 font-medium">Elevated (40-70%)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50"></div>
                  <span className="text-[11px] text-slate-300 font-medium">Secure (&lt;40%)</span>
                </div>
              </div>
            </div>

            <div>
              <span className="text-[9px] font-bold text-slate-500 uppercase block mb-2">Transaction Volume</span>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-10 bg-slate-600 rounded-full" style={{ height: '6px' }}></div>
                  <span className="text-[10px] text-slate-400 font-medium">₹2M+ (Max)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-1 w-10 bg-slate-600 rounded-full" style={{ height: '1.2px' }}></div>
                  <span className="text-[10px] text-slate-400 font-medium">₹500k- (Min)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fraud Alert HUD - Top Left */}
      {(detectedCycles.length > 0 || highValueLinks.length > 0) && (
        <div className="absolute top-6 left-6 z-50 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="bg-red-500/10 border border-red-500/50 backdrop-blur-md px-6 py-4 rounded-3xl flex items-center gap-4 shadow-2xl shadow-red-500/20">
            <div className="bg-red-500 p-2 rounded-xl animate-pulse">
              <ShieldAlert className="text-white" size={24} />
            </div>
            <div>
              <h3 className="text-white font-black text-sm tracking-tighter uppercase">Fraud Pattern Heatmap Active</h3>
              <p className="text-red-400/80 text-[10px] font-bold tracking-widest uppercase">
                {detectedCycles.length} Loop Detected | Fund Layering Analysis
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Pattern Detail Card - Bottom Left */}
      {selectedPattern && (
        <div className="absolute bottom-6 left-6 z-50 w-80 animate-in fade-in slide-in-from-left-4 duration-500">
          <div className="bg-slate-900/90 border border-white/10 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-3xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-full flex items-center gap-1">
                <Activity size={10} /> AI Pattern Intelligence
              </span>
              <button onClick={() => setSelectedPattern(null)} className="text-white/20 hover:text-white">✕</button>
            </div>
            <h4 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
              <AlertTriangle className="text-amber-500" size={20} />
              {selectedPattern.type === 'cycle' ? 'Circular Transaction Loop' : 'Repeated High-Value Transfer'}
            </h4>
            <div className="space-y-4 mt-4">
              {selectedPattern.type === 'cycle' && (
                <div className="flex flex-col gap-2">
                  {selectedPattern.data.map((nodeId, idx) => {
                    const node = data.nodes.find(n => n.id === nodeId);
                    return (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-red-500/20 border border-red-500/50 rounded-lg flex items-center justify-center text-[10px] font-bold text-red-500">{idx + 1}</div>
                        <span className="text-sm text-slate-300 font-medium">{node?.name}</span>
                        {idx < selectedPattern.data.length - 1 && <ArrowRight size={14} className="text-slate-600" />}
                      </div>
                    );
                  })}
                  <div className="flex items-center gap-3 mt-1">
                    <div className="w-6 h-6 bg-red-500/30 border border-red-500/50 rounded-lg flex items-center justify-center text-[10px] font-bold text-red-500"><RefreshCcw size={10} /></div>
                    <span className="text-sm text-red-400 font-bold tracking-tight">Loop Complete</span>
                  </div>
                </div>
              )}
              <div className="bg-slate-800/50 p-4 rounded-2xl border border-white/5 mt-4">
                <p className="text-[11px] leading-relaxed text-slate-400 italic">
                  "Thermal sensors identify heat clusters in {selectedPattern.data.length} nodal points. Financial friction exceeds threshold."
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Controls Overlay */}
      <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {[
          { icon: <ZoomIn size={18} />, action: () => fgRef.current.zoom(fgRef.current.zoom() * 1.2, 400) },
          { icon: <ZoomOut size={18} />, action: () => fgRef.current.zoom(fgRef.current.zoom() * 0.8, 400) },
          { icon: <Maximize2 size={18} />, action: () => fgRef.current.zoomToFit(400) },
          { icon: <RefreshCcw size={18} />, action: () => fgRef.current.centerAt(0, 0, 400) }
        ].map((ctrl, i) => (
          <button key={i} onClick={ctrl.action} className="bg-slate-900/60 border border-white/10 hover:border-indigo-500/50 text-white w-10 h-10 rounded-xl cursor-pointer flex items-center justify-center backdrop-blur-md transition-all">
            {ctrl.icon}
          </button>
        ))}
      </div>

      <ForceGraph2D
        ref={fgRef}
        graphData={data}
        backgroundColor="transparent"
        nodeLabel={n => `
          <div style="background: rgba(15, 23, 42, 0.95); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 12px; font-family: Inter, sans-serif; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);">
            <div style="color: #94a3b8; font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px;">Entity Profile</div>
            <div style="color: white; font-size: 13px; font-weight: 700; margin-bottom: 8px;">${n.name}</div>
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
              <div style="width: 8px; h: 8px; border-radius: 50%; background: ${getHeatmapColor(n.riskScore)}"></div>
              <span style="color: #cbd5e1; font-size: 11px; font-weight: 600;">Risk Score: ${n.riskScore}%</span>
            </div>
            <div style="color: #64748b; font-size: 10px; font-weight: 500;">Status: ${n.riskLevel}</div>
          </div>
        `}
        nodeRelSize={6}
        linkWidth={l => getEdgeThickness(l.value)}
        linkColor={l => {
          const type = isLinkInPattern(l);
          if (type === 'cycle') return '#ef4444';
          if (type === 'high_value') return '#f59e0b';
          return 'rgba(255, 255, 255, 0.08)';
        }}
        linkDirectionalParticles={l => isLinkInPattern(l) ? 4 : 0}
        linkDirectionalParticleSpeed={0.01}
        linkDirectionalParticleWidth={4}
        linkDirectionalArrowLength={4}
        linkDirectionalArrowRelPos={1}
        linkCurvature={0.2}
        onNodeHover={node => setHoverNode(node ? String(node.id) : null)}
        nodeCanvasObject={(node, ctx, globalScale) => {
          const risk = node.riskScore || 0;
          const inCycle = isNodeInCycle(node.id);
          const baseColor = getHeatmapColor(risk);
          const size = inCycle ? 8 : (5 + (risk / 50));
          const label = node.name || 'Unknown';
          const fontSize = Math.max(12 / globalScale, 1);

          // Outer Glow
          try {
            const gradient = ctx.createRadialGradient(node.x, node.y, size, node.x, node.y, size + 4);
            gradient.addColorStop(0, `${baseColor}44`);
            gradient.addColorStop(1, 'transparent');
            ctx.beginPath();
            ctx.arc(node.x, node.y, size + 4, 0, 2 * Math.PI, false);
            ctx.fillStyle = gradient;
            ctx.fill();
          } catch (e) {
            // Fallback if gradient fails
          }

          // Node Circle
          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
          ctx.fillStyle = baseColor;
          ctx.fill();
          
          if (globalScale > 1.2 || inCycle) {
            ctx.font = `600 ${fontSize}px Inter, sans-serif`;
            const textWidth = ctx.measureText(label).width;
            ctx.fillStyle = 'rgba(10, 10, 12, 0.85)';
            ctx.fillRect(node.x - textWidth / 2 - 4, node.y - fontSize - (size + 5), textWidth + 8, fontSize + 4);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = globalScale > 2 ? '#fff' : baseColor;
            ctx.fillText(label, node.x, node.y - (size + 10));
          }
        }}
      />
    </div>
  );
};

export default Graph;
